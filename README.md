# INFV-04 – Testování a volba postupu (JavaScript)

## Spuštění
Otevři `index.html` a v prohlížeči otevři konzoli (F12 → Console).

## A) Součet kladných – pravidla
- Počítám pouze čísla **> 0** (nula se nepočítá).
- Nečíselné hodnoty a `NaN` ignoruji.
- Pokud vstup není pole, vracím `0`.

## B) Porovnání odstranění duplicit (měření času)
| Varianta | Velikost vstupu | Čas (ms) | Počet unikátů |
|---------|------------------|---------:|--------------:|
| List    | 1000             | 1.00     | 200           |
| Set     | 1000             | 0.00     | 200           |
| List    | 50000            | 217.00   | 2000          |
| Set     | 50000            | 6.00     | 2000          |

## C) Mini-report
U „součtu kladných“ jsem zvolila pravidlo, že se počítají jen čísla větší než nula (nula se nepočítá).
Funkci jsem zpevnila tak, že vrací 0 pro neplatný vstup a ignoruje nečíselné hodnoty a `NaN`.
Správnost jsem ověřila pomocí testů v konzoli, které vypisují očekávaný a skutečný výsledek a stav OK/FAIL.
U odstranění duplicit jsem porovnala seznamový přístup (`includes`) a řešení pomocí `Set` na malém i velkém vstupu.
V praxi bych zvolila `Set`, protože je rychlejší hlavně u větších dat.
