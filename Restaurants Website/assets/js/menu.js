/* 
   ==========================================================================
   THE GREEN GAZEBO - MENU PAGE SCRIPT
   Author: Senior Full-Stack Developer & Brand Designer
   Description: Dynamic menu rendering, categories filtering, instant search.
   ========================================================================== 
*/

// --- MENU DATA WIDGET (Static JSON matching screenshot details & local vibes) ---
const menuDatabase = [
  // Chef Specials
  {
    id: 'cs1',
    title: 'Signature Chicken Raan',
    description: 'Slow-cooked whole chicken marinated in royal spices, char-grilled in tandoor and served with mint chutney and laccha onions. A house legend.',
    price: 1199,
    category: 'chef-specials',
    diet: 'non-veg',
    spiceLevel: 2,
    tag: 'chef special',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'cs2',
    title: 'Premium Murg Mussalam',
    description: 'Whole chicken stuffed with spiced minced mutton and boiled eggs, slow-simmered in a rich, velvety cashew-tomato gravy. Fit for royalty.',
    price: 1299,
    category: 'chef-specials',
    diet: 'non-veg',
    spiceLevel: 3,
    tag: 'chef special',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop'
  },
  // Grill
  {
    id: 'gr1',
    title: 'Angara Chicken Tikka',
    description: 'Boneless chicken chunks marinated in yogurt and hot red chillies, skewered and roasted over open coals.',
    price: 499,
    category: 'grill',
    diet: 'non-veg',
    spiceLevel: 3,
    tag: '',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gr2',
    title: 'Tandoori Malai Broccoli',
    description: 'Fresh broccoli florets coated in a rich mixture of cream, cheese, and green cardamom, grilled to golden perfection.',
    price: 429,
    category: 'grill',
    diet: 'veg',
    spiceLevel: 1,
    tag: '',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gr3',
    title: 'Tandoori Soya Chaap',
    description: 'Succulent soya pieces marinated in rich spices and grilled in clay oven with butter baste.',
    price: 399,
    category: 'grill',
    diet: 'veg',
    spiceLevel: 2,
    tag: '',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800&auto=format&fit=crop'
  },
  // Starters
  {
    id: 'st1',
    title: 'Crispy Veg Spring Rolls',
    description: 'Crispy fried sheets loaded with finely sliced stir-fried veggies, glass noodles, and aromatic herbs.',
    price: 349,
    category: 'starters',
    diet: 'veg',
    spiceLevel: 1,
    tag: '',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'st2',
    title: 'Schezwan Chilli Paneer',
    description: 'Crispy paneer cubes tossed in a spicy, tang Schezwan sauce with bell peppers, spring onions, and garlic.',
    price: 389,
    category: 'starters',
    diet: 'veg',
    spiceLevel: 3,
    tag: '',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'st3',
    title: 'Koliwada Fish Fry',
    description: 'Fresh caught fish fillets batter-coated with local Koliwada spices, golden fried, served with lemon.',
    price: 529,
    category: 'starters',
    diet: 'non-veg',
    spiceLevel: 2,
    tag: '',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop'
  },
  // Veg Main Course
  {
    id: 'vg1',
    title: 'Paneer Lababdar',
    description: 'Cottage cheese triangles cooked in a spicy onion-tomato gravy finished with butter, cream, and grated paneer.',
    price: 449,
    category: 'veg',
    diet: 'veg',
    spiceLevel: 2,
    tag: '',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'vg2',
    title: 'Dal Makhani Gazebo',
    description: 'Black lentils slow-cooked overnight on charcoal with cream and fresh churned butter. Creamy, rich perfection.',
    price: 399,
    category: 'veg',
    diet: 'veg',
    spiceLevel: 1,
    tag: '',
    image: 'https://images.unsplash.com/photo-1585938338990-247598c4842d?q=80&w=800&auto=format&fit=crop'
  },
  // Non Veg Main Course
  {
    id: 'nv1',
    title: 'Butter Chicken Masala',
    description: 'Tandoori grilled chicken shreds simmered in a mildly sweet tomato-butter gravy accented with dry fenugreek.',
    price: 499,
    category: 'non-veg',
    diet: 'non-veg',
    spiceLevel: 1,
    tag: '',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'nv2',
    title: 'Nawabi Mutton Rogan Josh',
    description: 'Tender mutton pieces slow cooked in aromatic Kashmiri red spices, yogurt, and warm spices. True gourmet specialty.',
    price: 599,
    category: 'non-veg',
    diet: 'non-veg',
    spiceLevel: 2,
    tag: '',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
  },
  // Desserts
  {
    id: 'ds1',
    title: 'Sizzling Chocolate Brownie',
    description: 'Hot walnut chocolate brownie served with cold vanilla ice cream and sizzling rich fudge on a iron platter.',
    price: 299,
    category: 'desserts',
    diet: 'veg',
    spiceLevel: 0,
    tag: '',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ds2',
    title: 'Royal Shahi Tukda',
    description: 'Fried bread pieces soaked in sweet saffron syrup, topped with rich rabri and garnishing of almonds and pistachios.',
    price: 249,
    category: 'desserts',
    diet: 'veg',
    spiceLevel: 0,
    tag: '',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop'
  },
  // Beverages / Drinks
  {
    id: 'bv1',
    title: 'Mint Mojito Supreme',
    description: 'Fresh mint leaves, lime slices, brown sugar muddles with soda ice. The ultimate summer refresher.',
    price: 199,
    category: 'beverages',
    diet: 'veg',
    spiceLevel: 0,
    tag: '',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
  },
  // Happy Hour
  {
    id: 'hh1',
    title: 'Draught Beer Tower (3L)',
    description: 'Chilled draught premium Kingfisher beer tower. Perfect companion for group hangouts and grill matches.',
    price: 699,
    category: 'happy-hour',
    diet: 'non-veg',
    spiceLevel: 0,
    tag: 'happy hour',
    image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=800&auto=format&fit=crop'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const menuGrid = document.getElementById('menu-grid');
  const searchInput = document.getElementById('menu-search');
  const filterButtons = document.querySelectorAll('.menu-filter-btn');
  const emptyState = document.getElementById('menu-empty-state');

  if (!menuGrid) return;

  let activeCategory = 'all';
  let searchQuery = '';

  // Initial Render
  renderMenu();

  // Category Filtering
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      activeCategory = button.getAttribute('data-filter');
      renderMenu();
    });
  });

  // Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }

  // Render function
  function renderMenu() {
    menuGrid.innerHTML = '';
    
    // Filter database
    const filteredItems = menuDatabase.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery) || 
                            item.description.toLowerCase().includes(searchQuery);
      return matchesCategory && matchesSearch;
    });

    if (filteredItems.length === 0) {
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    filteredItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'dish-card reveal active';
      
      // Diet badge html
      const dietBadge = item.diet === 'veg' 
        ? `<span class="dish-diet diet-veg"><span class="diet-dot">●</span> VEG</span>` 
        : `<span class="dish-diet diet-nonveg"><span class="diet-dot">●</span> NON-VEG</span>`;
      
      // Spice level html
      let spiceHtml = '';
      if (item.spiceLevel > 0) {
        spiceHtml = `<span class="dish-spice" title="Spice Level: ${item.spiceLevel}/3">`;
        for (let i = 0; i < 3; i++) {
          spiceHtml += i < item.spiceLevel ? '🌶️' : '☆';
        }
        spiceHtml += `</span>`;
      }

      // Special tag badge html
      const tagBadgeHtml = item.tag 
        ? `<span class="dish-tag ${item.tag === 'chef special' ? 'tag-chef' : 'tag-happy'}">${item.tag}</span>`
        : '';

      card.innerHTML = `
        <div class="dish-card-img">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          ${tagBadgeHtml}
          <button class="dish-favorite" aria-label="Add to favorites" onclick="toggleFavorite(this, '${item.id}')">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="dish-card-content">
          <div class="dish-card-header">
            <h3 class="dish-title">${item.title}</h3>
            <span class="dish-price">₹${item.price}</span>
          </div>
          <p class="dish-desc">${item.description}</p>
          <div class="dish-footer">
            <div class="dish-meta">
              ${dietBadge}
              ${spiceHtml}
            </div>
            <button class="btn btn-primary" style="padding: 0.5rem 1.2rem; font-size: 0.75rem;" onclick="orderDish('${item.title}')">Add to Order</button>
          </div>
        </div>
      `;
      menuGrid.appendChild(card);
    });
  }
});

// Interactive actions
function toggleFavorite(btn, dishId) {
  btn.classList.toggle('active');
  const isFav = btn.classList.contains('active');
  
  if (isFav) {
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    showToast('Dish Favorited', 'Added to your favorites list.', 'success');
  } else {
    btn.querySelector('svg').setAttribute('fill', 'none');
    showToast('Dish Unfavorited', 'Removed from your favorites list.', 'info');
  }
}

function orderDish(title) {
  showToast('Added to Cart', `1x ${title} has been added to your table order.`, 'success');
}
