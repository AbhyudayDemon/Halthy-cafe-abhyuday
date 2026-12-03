// Sample menu: edit names, descriptions, prices and photographs here.
const products = [
  {
    "id": 1,
    "name": "Classic Cappuccino",
    "description": "Rich espresso, steamed milk and a soft foam finish.",
    "price": 149,
    "category": "Coffee",
    "image": "assets/images/products/1.jpg",
    "alt": "A cup of freshly brewed coffee"
  },
  {
    "id": 2,
    "name": "Iced Latte",
    "description": "Espresso poured over chilled milk and ice.",
    "price": 179,
    "category": "Coffee",
    "image": "assets/images/products/2.jpg",
    "alt": "Iced coffee in a glass"
  },
  {
    "id": 3,
    "name": "Cold Coffee",
    "description": "A creamy, chilled coffee pick-me-up.",
    "price": 169,
    "category": "Coffee",
    "image": "assets/images/products/3.jpg",
    "alt": "Cold coffee drink"
  },
  {
    "id": 4,
    "name": "Espresso",
    "description": "A small cup with a bold coffee character.",
    "price": 99,
    "category": "Coffee",
    "image": "assets/images/products/4.jpg",
    "alt": "Espresso coffee"
  },
  {
    "id": 5,
    "name": "Chocolate Protein Shake",
    "description": "Chocolate, milk and protein blend. Ask about ingredients.",
    "price": 229,
    "category": "Beverages",
    "image": "assets/images/products/5.jpg",
    "alt": "Creamy chocolate shake"
  },
  {
    "id": 6,
    "name": "Berry Smoothie",
    "description": "A bright blend of berries, banana and yoghurt.",
    "price": 219,
    "category": "Beverages",
    "image": "assets/images/products/6.jpg",
    "alt": "Fresh fruit smoothie"
  },
  {
    "id": 7,
    "name": "Fresh Orange Juice",
    "description": "A refreshing citrus favourite.",
    "price": 149,
    "category": "Beverages",
    "image": "assets/images/products/7.jpg",
    "alt": "Fresh orange juice"
  },
  {
    "id": 8,
    "name": "Chocolate Milkshake",
    "description": "A creamy chocolate shake for a little indulgence.",
    "price": 199,
    "category": "Beverages",
    "image": "assets/images/products/8.jpg",
    "alt": "Chocolate milkshake in a glass"
  },
  {
    "id": 9,
    "name": "Grilled Veg Sandwich",
    "description": "Grilled vegetables and cheese on toasted bread.",
    "price": 179,
    "category": "Food",
    "image": "assets/images/products/9.jpg",
    "alt": "Toasted sandwich"
  },
  {
    "id": 10,
    "name": "Classic Veg Burger",
    "description": "Vegetable patty, crisp lettuce and a toasted bun.",
    "price": 189,
    "category": "Food",
    "image": "assets/images/products/10.jpg",
    "alt": "Burger with lettuce and tomato"
  },
  {
    "id": 11,
    "name": "Paneer Wrap",
    "description": "Paneer, crunchy vegetables and a creamy dressing.",
    "price": 219,
    "category": "Food",
    "image": "assets/images/products/11.jpg",
    "alt": "Freshly prepared wrap"
  },
  {
    "id": 12,
    "name": "Avocado & Egg Toast",
    "description": "Avocado and eggs on crunchy toast.",
    "price": 169,
    "category": "Food",
    "image": "assets/images/products/12.jpg",
    "alt": "Avocado and egg toast"
  },
  {
    "id": 13,
    "name": "Garden Fresh Salad",
    "description": "Leafy greens, cucumber, tomatoes and a light dressing.",
    "price": 199,
    "category": "Healthy Meals",
    "image": "assets/images/products/13.jpg",
    "alt": "Colourful vegetable salad"
  },
  {
    "id": 14,
    "name": "Fruit & Oats Bowl",
    "description": "Rolled oats with seasonal fruit, seeds and nuts.",
    "price": 189,
    "category": "Healthy Meals",
    "image": "assets/images/products/14.jpg",
    "alt": "Oats breakfast bowl"
  },
  {
    "id": 15,
    "name": "Chickpea Garden Bowl",
    "description": "Chickpeas, leafy greens and fresh vegetables in one bowl.",
    "price": 269,
    "category": "Healthy Meals",
    "image": "assets/images/products/15.jpg",
    "alt": "Fresh vegetable and grain bowl"
  },
  {
    "id": 16,
    "name": "Wholesome Grain Bowl",
    "description": "A colourful mix of grains, vegetables and seeds.",
    "price": 299,
    "category": "Healthy Meals",
    "image": "assets/images/products/16.jpg",
    "alt": "Balanced meal bowl"
  },
  {
    "id": 17,
    "name": "Egg & Avocado Bowl",
    "description": "Eggs, avocado and greens for a satisfying breakfast.",
    "price": 199,
    "category": "Healthy Meals",
    "image": "assets/images/products/17.jpg",
    "alt": "Eggs, avocado and vegetables"
  },
  {
    "id": 18,
    "name": "Chocolate Bites",
    "description": "A small selection of chocolate treats for your coffee break.",
    "price": 119,
    "category": "Food",
    "image": "assets/images/products/18.jpg",
    "alt": "Assorted chocolate bites"
  }
];
function productCard(p) {
 const article=document.createElement('article'); article.className='product-card';
 const img=document.createElement('img'); img.src=p.image; img.alt=p.alt; img.loading='lazy'; img.width=640; img.height=480;
 const body=document.createElement('div'); body.className='product-body';
 const category=document.createElement('span'); category.className='category'; category.textContent=p.category;
 const title=document.createElement('h3'); title.textContent=p.name;
 const description=document.createElement('p'); description.textContent=p.description;
 const price=document.createElement('strong'); price.className='price'; price.textContent='₹'+p.price;
 body.append(category,title,description,price); article.append(img,body); return article;
}
const grid=document.querySelector('[data-products]');
if(grid){
 const featured=grid.dataset.products==='featured';
 const render=(category='All')=>{const list=featured ? [products[0],products[12],products[4]] : products.filter(p=>category==='All'||p.category===category); grid.replaceChildren(...list.map(productCard)); const count=document.querySelector('#result-count'); if(count)count.textContent=list.length+' sample selections';};
 render();
 document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render(button.dataset.filter);}));
}
