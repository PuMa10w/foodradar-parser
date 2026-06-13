#!/usr/bin/env python3
"""Data Normalizer - Fuzzy matching for products"""

from difflib import SequenceMatcher
import numpy as np
from typing import Dict, List, Tuple

def levenshtein_distance(s1: str, s2: str) -> int:
    """Расстояние Левенштейна"""
    if len(s1) < len(s2):
        return levenshtein_distance(s2, s1)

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

def jaro_winkler_similarity(s1: str, s2: str) -> float:
    """Схожесть Джаро-Винклера (более точная для названий)"""
    s1, s2 = s1.lower(), s2.lower()
    
    if s1 == s2:
        return 1.0

    len1, len2 = len(s1), len(s2)
    if len1 == 0 or len2 == 0:
        return 0.0

    match_window = max(len1, len2) // 2 - 1
    match_window = max(0, match_window)

    s1_matches = [False] * len1
    s2_matches = [False] * len2

    matched_chars = []
    transpositions = 0

    # Найти совпадения
    for i in range(len1):
        start = max(0, i - match_window)
        end = min(i + match_window + 1, len2)

        for j in range(start, end):
            if s2[j] == s1[i] and not s2_matches[j]:
                s1_matches[i] = s2_matches[j] = True
                matched_chars.append(s1[i])
                break

    if not matched_chars:
        return 0.0

    # Подсчитать транспозиции
    k = 0
    for i in range(len1):
        if s1_matches[i]:
            if matched_chars[k] != s2[i]:
                transpositions += 1
            k += 1

    transpositions //= 2

    jaro = (
        len(matched_chars) / len1 +
        len(matched_chars) / len2 +
        (len(matched_chars) - transpositions) / len(matched_chars
    ) / 3

    # Winkler modification
    prefix = 0
    for i in range(min(len1, len2)):
        if s1[i] == s2[i]:
            prefix += 1
        else:
            break

    prefix = min(4, prefix)

    return jaro + prefix * 0.1 * (1 - jaro)

class ProductMatcher:
    """Склейка одинаковых товаров из разных магазинов"""
    
    def __init__(self, similarity_threshold: float = 0.85):
        self.threshold = similarity_threshold
        self.merged_products: Dict[str, List[Dict]] = {}

    def normalize(self, products: List[Dict]) -> List[Dict]:
        """Нормализовать список товаров"""
        for product in products:
            name = product.get('name', '').lower()
            matched_id = None

            # Поиск совпадений
            for existing_id, existing_products in self.merged_products.items():
                if self._is_match(name, existing_id):
                    matched_id = existing_id
                    break

            # Добавить товар
            if matched_id:
                self.merged_products[matched_id].append(product)
            else:
                product['id'] = self._generate_id(name)
                self.merged_products[product['id']] = [product]

        return self._build_merged_list()

    def _is_match(self, name1: str, name2: str) -> bool:
        """Проверить совпадение названий"""
        jw = jaro_winkler_similarity(name1, name2)
        ld = 1 - levenshtein_distance(name1, name2) / max(len(name1), len(name2), 1)
        return (jw + ld) / 2 > self.threshold

    def _generate_id(self, name: str) -> str:
        """Сгенерировать ID товара"""
        import hashlib
        return hashlib.md5(name.encode()).hexdigest()[:8]

    def _build_merged_list(self) -> List[Dict]:
        """Построить список совмещенных товаров"""
        result = []
        for product_id, products in self.merged_products.items():
            # Взять среднюю цену
            avg_price = sum(p.get('price', 0) for p in products) / len(products)
            
            result.append({
                'id': product_id,
                'name': products[0].get('name', ''),
                'price': round(avg_price, 2),
                'stores': products,  # Все варианты в разных магазинах
                'best_offer': min(products, key=lambda x: x.get('price', 999999)),
            })
        return result
