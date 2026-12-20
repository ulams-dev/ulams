needs: 0000 @inventories
gate: port/gates/file.sh port/CONTRACT-MAP.md CONTRACT-MAP-COMPLETE 60
mode: yolo
commit: docs(port): map of cross-package calls
---
Write `port/CONTRACT-MAP.md` from the package inventories. For every package directory in `port/packages/`, read only the section "## Cross-package dependencies" of its `inventory.md` (use search to find the section; do not read whole files). Produce one table: consumer package, provider package, what is used (class or method), and the proposed `contracts` interface method. Group by provider and list, per provider, the final interface it should offer. Mark providers that are not ported (commerce packages replaced by Sylius: cart, commerce, payments, przelewy24-php, shopping-cart, vouchers) as "external: Sylius bridge". Process the packages in batches of ten and append to the file after each batch so that progress survives a restart. End the file with the line `CONTRACT-MAP-COMPLETE`.
