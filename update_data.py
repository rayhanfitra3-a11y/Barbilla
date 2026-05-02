import re

with open('/home/rayhanfitra/Documents/Barbila/data.js', 'r') as f:
    text = f.read()

start_idx = text.find('produk: [')
end_idx = text.find('  ],\n};', start_idx) + 4

produk_str = text[start_idx:end_idx]

# Extract items
items = re.findall(r'\{[^{}]+\}', produk_str)

# Remove first 3 items
items = items[3:]

j_5 = next(x for x in items if '14-00-41-613' in x)
j_16 = next(x for x in items if '14-02-57-673' in x)

items.remove(j_5)
items.remove(j_16)

j_5 = re.sub(r'nama: ".*?"', 'nama: "Jajanan 1"', j_5)
j_5 = re.sub(r'badge: ".*?"', 'badge: "Best Seller"', j_5)
j_5 = re.sub(r'badgeWarna: ".*?"', 'badgeWarna: "terracotta"', j_5)

j_16 = re.sub(r'nama: ".*?"', 'nama: "Jajanan 2"', j_16)
j_16 = re.sub(r'badge: ".*?"', 'badge: "Favorit"', j_16)
j_16 = re.sub(r'badgeWarna: ".*?"', 'badgeWarna: "hijau"', j_16)

new_items = [j_5, j_16] + items

count = 3
for i in range(2, len(new_items)):
    if 'nama: "Jajanan' in new_items[i]:
        new_items[i] = re.sub(r'nama: "Jajanan \d+"', f'nama: "Jajanan {count}"', new_items[i])
        count += 1

out = "produk: [\n"
for item in new_items:
    out += "    " + item + ",\n"
out += "  ],"

new_text = text[:start_idx] + out + text[end_idx:]

with open('/home/rayhanfitra/Documents/Barbila/data.js', 'w') as f:
    f.write(new_text)

print("done")
