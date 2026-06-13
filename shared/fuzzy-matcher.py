#!/usr/bin/env python3
"""Fuzzy Product Matcher - Unifies products across stores"""

import re
import logging
from difflib import SequenceMatcher
from typing import List, Dict, Tuple

logging.basicConfig(level=logging.INFO)

def normalize_name(name: str) -> str:
    """Нормализация названия товара"""
    name = name.lower()
    # Убираем лишние слова
    name = re.sub(r'(продукт|йогурт|молоко)\s+', r'\1 ', name)
    # Убираем вес/объём из названия
    name = re.sub(r'\s*\d+[.,]?\d*\s*(г|мл|л|кг)\.?$', '', name)
    # Убираем %%
    name = re.sub(r'\s*\d+%', '', name)
    return name.strip()

def levenshtein_distance(s1: str, s2: str) -> int:
    """Расстояние Левенштейна"""
    if len(s1) < len(s2):
        return levenshtein_distance(s2, s1)
    
    if len(s2) == 0:
        return len(s1)
    
    previous = range(len(s2) + 1)
    for i, c1 in enumerate(s1):
        current = [i + 1]
        for j, c2 in enumerate(s2):
            current.append(min(previous[j + 1] + 1, current[j] + 1, previous[j] + (c1 != c2)))
        previous = current
    
    return previous[-1]

def jaro_winkler(s1: str, s2: str) -> float:
    """Сходство Джаро-Винклера (0-1)"""
    def jaro(s1: str, s2: str) -> float:
        if s1 == s2:
            return 1.0
        
        len1, len2 = len(s1), len(s2)
        match_window = max(len1, len2) // 2 - 1
        match_window = max(match_window, 0)
        
        s1_matches = [False] * len1
        s2_matches = [False] * len2
        
        matches = transpositions = 0
        
        for i in range(len1):
            start = max(0, i - match_window)
            end = min(i + match_window + 1, len2)
            
            for j in range(start, end):
                if s2_matches[j] or s1[i] != s2[j]:
                    continue
                s1_matches[i] = s2_matches[j] = True
                matches += 1
                break
        
        if matches == 0:
            return 0.0
        
        k = 0
        for i in range(len1):
            if not s1_matches[i]:
                continue
            while not s2_matches[k]:
                k += 1
            if s1[i] != s2[k]:
                transpositions += 1
            k += 1
        
        return (matches / len1 + matches / len2 + (matches - transpositions/2) / matches) / 3
    
    j = jaro(s1, s2)
    prefix = 0
    for i in range(min(4, min(len(s1), len(s2)))):
        if s1[i] == s2[i]:
            prefix += 1
        else:
            break
    
    return j + 0.1 * prefix * (1 - j)

class ProductMatcher:
    def __init__(self, threshold: float = 0.85):
        self.threshold = threshold
        self.product_map = {}  # canonical_id -> list of products
    
    def match_products(self, products: List[Dict]) -> List[Dict]:
        """Склеить одинаковые товары"""
        matched = {}
        
        for product in products:
            canonical_name = normalize_name(product.get('name', ''))
            canonical_key = self._find_canonical(canonical_name, matched)
            
            if canonical_key and jaro_winkler(canonical_name, canonical_key) > self.threshold:
                # Добавляем в существующую группу
                matched[canonical_key]['stores'].append(product)
            else:
                # Создаём новую группу
                matched[canonical_name] = {
                    'name': canonical_name,
                    'canonical_name': canonical_name,
                    'stores': [product]
                }
        
        return list(matched.values())
    
    def _find_canonical(self, name: str, matched: Dict) -> str:
        for existing in matched:
            if jaro_winkler(name, existing) > self.threshold:
                return existing
        return name

# Пример использования
if __name__ == '__main__':
    # Пример из задачи
    products = [
        {'name': 'Йогурт Данон клубн. 110г', 'store': 'Лента', 'price': 89.9},
        {'name': 'Продукт йогуртный Danone Клубника 2.5% 110г', 'store': 'Перекрёсток', 'price': 95.5},
    ]
    
    matcher = ProductMatcher()
    unified = matcher.match_products(products)
    print(f"Uniqued to {len(unified)} product(s)")
