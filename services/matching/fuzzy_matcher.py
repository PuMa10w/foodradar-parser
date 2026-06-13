#!/usr/bin/env python3
"""Fuzzy Matcher - Product deduplication for FoodRadar"""

import re
from typing import List, Dict, Tuple
from collections import defaultdict

class FuzzyMatcher:
    def __init__(self, threshold: float = 0.85):
        self.threshold = threshold
        self.product_cache: Dict[str, List] = defaultdict(list)

    def normalize(self, text: str) -> str:
        """Нормализация: убрать артефакты, привести к нижнему регистру"""
        text = text.lower()
        text = re.sub(r'[®™]', '', text)  # Удалить знаки товарного знака
        text = re.sub(r'\d+[.,]?\d*\s*(?:г|мл|кг|л)', '', text)  # Удалить вес/объём
        text = re.sub(r'\s+', ' ', text).strip()
        return text

    def levenshtein(self, s1: str, s2: str) -> int:
        """Расстояние Левенштейна"""
        if len(s1) < len(s2):
            return self.levenshtein(s2, s1)

        if len(s2) == 0:
            return len(s1)

        previous_row = range(len(s2) + 1)
        for i, c1 in enumerate(s1):
            current_row = [i + 1]
            for j, c2 in enumerate(s2):
                insertions = previous_row[j + 1] + 1
                deletions = current_row[j] + 1
                substitutions = previous_row[j] + (c1 != c2)
                current_row.append(min(insertions, deletions, substitutions))
            previous_row = current_row

        return previous_row[-1]

    def jaro_winkler(self, s1: str, s2: str) -> float:
        """Схожесть Джаро-Винклера"""
        s1, s2 = s1.lower(), s2.lower()

        if s1 == s2:
            return 1.0

        len1, len2 = len(s1), len(s2)
        match_window = max(len1, len2) // 2 - 1

        s1_matches = [False] * len1
        s2_matches = [False] * len2

        # Найти совпадения
        matches = 0
        for i in range(len1):
            start = max(0, i - match_window)
            end = min(i + match_window + 1, len2)

            for j in range(start, end):
                if s1[i] == s2[j] and not s2_matches[j]:
                    s1_matches[i] = s2_matches[j] = True
                    matches += 1
                    break

        if matches == 0:
            return 0.0

        # Найти транспозиции
        s1_trans, s2_trans = 0, 0
        k = 0
        for i in range(len1):
            if s1_matches[i]:
                while not s2_matches[k]:
                    k += 1
                if s1[i] != s2[k]:
                    s1_trans += 1
                    s2_trans += 1
                k += 1

        jaro = (matches / len1 + matches / len2 + (matches - s1_trans / 2) / matches) / 3
        winkler = jaro + 0.1 * min(4, len(s1)) * (jaro - 0.7) if s1[0] == s2[0] else jaro

        return winkler

    def similarity(self, s1: str, s2: str) -> float:
        """Комбинированная метрика"""
        jaro = self.jaro_winkler(s1, s2)
        lev = 1 - (self.levenshtein(s1, s2) / max(len(s1), len(s2))) if max(len(s1), len(s2)) > 0 else 0
        return (jaro * 0.6 + lev * 0.4)

    def find_product_group(self, product_name: str, products: List[Dict]) -> str:
        """Найти или создать группу товара"""
        normalized = self.normalize(product_name)

        for group_id, group_products in self.product_cache.items():
            group_name = group_products[0].get('normalized_name', group_products[0]['name'])
            if self.similarity(normalized, group_name) >= self.threshold:
                return group_id

        # Новая группа
        return f"group_{len(self.product_cache)}"

    def merge_products(self, products: List[Dict]) -> Dict[str, List[Dict]]:
        """Склеить дубликаты в группы"""
        groups = defaultdict(list)

        for product in products:
            group_id = self.find_product_group(product['name'], products)
            product['normalized_name'] = self.normalize(product['name'])
            product['similarity_score'] = self.similarity(product['normalized_name'], product['name'])
            groups[group_id].append(product)

        return dict(groups)


# Пример использования
if __name__ == '__main__':
    matcher = FuzzyMatcher()

    test_products = [
        {'name': 'Данон клубн. 110г', 'store': 'lenta', 'price': 59.9},
        {'name': 'Продукт йогуртный Danone Клубника 2.5% 110г', 'store': 'perekrestok', 'price': 64.9},
        {'name': 'Йогурт Danone Клубничный 110г', 'store': 'auchan', 'price': 57.9},
    ]

    groups = matcher.merge_products(test_products)
    print(f"Found {len(groups)} product groups")
    for group_id, items in groups.items():
        print(f"\n{group_id}:")
        for item in items:
            print(f"  - {item['name']} @ {item['store']}: {item['price']}₽")
