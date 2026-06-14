#!/usr/bin/env python3
"""Backup Sources - Alternative price sources by store"""

BACKUP_SOURCES = {
    'pyaterochka': [
        'https://catalog-ceny.ru/api/stores/pyaterochka',
        'https://5ka.ru/api/catalog/search',  # API магазина
    ],
    'perekrestok': [
        'https://catalog-ceny.ru/api/stores/perekrestok',
        'https://price.ru/api/stores/perekrestok',
    ],
    'auchan': [
        'https://catalog-ceny.ru/api/stores/auchan',
        'https://www.auchan.ru/catalog/api/search',
    ],
    'lenta': [
        'https://catalog-ceny.ru/api/stores/lenta',
        'https://price.ru/api/stores/lenta',
    ],
    'magnit': [
        'https://catalog-ceny.ru/api/stores/magnit',
        'https://www.magnet.ru/api/catalog/search',
    ],
    'vkusvill': [
        'https://catalog-ceny.ru/api/stores/vkusvill',
        'https://price.ru/api/stores/vkusvill',
    ],
    'metro': [
        'https://catalog-ceny.ru/api/stores/metro',
        'https://price.ru/api/stores/metro',
    ],
    'globus': [
        'https://catalog-ceny.ru/api/stores/globus',
        'https://price.ru/api/stores/globus',
    ],
    'okay': [
        'https://catalog-ceny.ru/api/stores/okay',
        'https://price.ru/api/stores/okay',
    ],
    'dixy': [
        'https://catalog-ceny.ru/api/stores/dixy',
        'https://price.ru/api/stores/dixy',
    ],
    'azbuka': [
        'https://catalog-ceny.ru/api/stores/azbuka',
        'https://price.ru/api/stores/azbuka',
    ],
    'samokat': [
        'https://catalog-ceny.ru/api/stores/samokat',
        'https://price.ru/api/stores/samokat',
    ],
    'yandex_market': [
        'https://catalog-ceny.ru/api/stores/yandex',
        'https://market.yandex.ru/api/search',
    ],
    'verny': [
        'https://catalog-ceny.ru/api/stores/verny',
        'https://price.ru/api/stores/verny',
    ],
    'svetofor': [
        'https://catalog-ceny.ru/api/stores/svetofor',
        'https://price.ru/api/stores/svetofor',
    ],
    'mirotorg': [
        'https://catalog-ceny.ru/api/stores/mirotorg',
        'https://price.ru/api/stores/mirotorg',
    ],
    'spar': [
        'https://catalog-ceny.ru/api/stores/spar',
        'https://price.ru/api/stores/spar',
    ],
    'fixprice': [
        'https://catalog-ceny.ru/api/stores/fixprice',
        'https://price.ru/api/stores/fixprice',
    ],
    'ulybka': [
        'https://catalog-ceny.ru/api/stores/ulybka',
        'https://price.ru/api/stores/ulybka',
    ],
    'regional': [
        'https://shops.moscow/api/stores',
        'https://price.ru/api/stores',
    ],
}

# RSS feeds - альтернативные
RSS_FEEDS = {
    'magnit': 'https://www.magnet.ru/rss/promotions',
    'pyaterochka': 'https://5ka.ru/rss/sale',
    'perekrestok': 'https://www.perekrestok.ru/rss/offers',
    'auchan': 'https://www.auchan.ru/rss/promotions',
}
