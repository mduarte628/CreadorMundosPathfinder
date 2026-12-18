```base
views:
  - type: cards
    name: Monstruos
    filters:
      and:
        - file.name != "Monstruos Remaster"
    groupBy:
      property: level
      direction: ASC
    order:
      - file.name
      - level
    image: note.image

```