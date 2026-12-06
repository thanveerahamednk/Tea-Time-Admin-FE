import { useMemo, useState } from 'react';
import { Coffee, CupSoda, Sandwich, Croissant, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useErpStore } from '../../../stores/useErpStore';
import { ListingPage } from '../../../components/listing/ListingPage';
import { ListingToolbar } from '../../../components/listing/ListingToolbar';
import { ListingCard } from '../../../components/listing/ListingCard';
import { FormButton } from '../../../components/forms/FormControls';

export const MenusPage = () => {
  const navigate = useNavigate();
  const { menuItems } = useErpStore();
  const [search, setSearch] = useState('');

  const categories = useMemo(() => [
    {
      name: 'Signature Karak & Teas',
      arName: 'شاي كرك مميز وشاي دم',
      desc: 'Authentic slow-simmered Karak, Royal Saffron Zafrani, and Cardamom Dum Chai.',
      itemCount: menuItems.filter((m) => m.category === 'Signature Karak & Teas').length,
      marginAvg: '75.2%',
      dailyVolume: '36,450 cups',
      icon: <Coffee size={18} />,
      color: '#DC2626',
    },
    {
      name: 'Specialty Hot Teas',
      arName: 'شاي سليماني وشاي أعشاب',
      desc: 'Sulaimani Mint Tea, Adani Spiced Chai, and Fresh Ginger Lemon Infusions.',
      itemCount: menuItems.filter((m) => m.category === 'Specialty Hot Teas').length,
      marginAvg: '82.3%',
      dailyVolume: '9,500 cups',
      icon: <Coffee size={18} />,
      color: '#EA580C',
    },
    {
      name: 'Iced Brews & Boba',
      arName: 'كرك مثلج وبوبا شاي',
      desc: 'Signature Chilled Karak Frappé with brown sugar tapioca pearls & milk tea.',
      itemCount: menuItems.filter((m) => m.category === 'Iced Brews & Refreshers').length,
      marginAvg: '77.1%',
      dailyVolume: '4,200 cups',
      icon: <CupSoda size={18} />,
      color: '#0284C7',
    },
    {
      name: 'Fresh Parottas & Rolls',
      arName: 'لفائف بروتا طازجة',
      desc: 'Egg & Cheese Malabar Parotta, Chicken Oman Chips crispy rolls.',
      itemCount: menuItems.filter((m) => m.category === 'Fresh Parottas & Rolls').length,
      marginAvg: '70.7%',
      dailyVolume: '15,500 rolls',
      icon: <Sandwich size={18} />,
      color: '#16A34A',
    },
    {
      name: 'Club Sandwiches',
      arName: 'كلوب ساندويتش تي تايم',
      desc: 'Triple-decker Tea Time Special Club with fries & signature dipping sauce.',
      itemCount: menuItems.filter((m) => m.category === 'Club Sandwiches').length,
      marginAvg: '70.0%',
      dailyVolume: '5,400 orders',
      icon: <Sandwich size={18} />,
      color: '#D97706',
    },
    {
      name: 'Pastries & Samosas',
      arName: 'سمبوسة ومخبوزات بن مسكا',
      desc: 'Crispy Punjabi Potato Samosas and warm Bun Maska with butter & fruit jam.',
      itemCount: menuItems.filter((m) => m.category === 'Pastries & Samosas').length,
      marginAvg: '76.5%',
      dailyVolume: '11,800 pieces',
      icon: <Croissant size={18} />,
      color: '#7C3AED',
    },
  ], [menuItems]);
  const query = search.trim().toLocaleLowerCase();
  const filtered = categories.filter(category => `${category.name} ${category.arName} ${category.desc}`.toLocaleLowerCase().includes(query));
  return <ListingPage label="Menus">
    <ListingToolbar search={search} onSearchChange={setSearch} searchLabel="Search menus"
      actions={<FormButton icon={<ArrowRight size={15} />} onClick={() => navigate('/products')}>View Products</FormButton>} />
    <div className="erp-listing-content" role="region" aria-label="Menu categories" tabIndex={0}>
      <div className="erp-listing-card-grid">{filtered.map(category => <ListingCard key={category.name} title={category.name} icon={category.icon}
        headerActions={<span className="erp-listing-status">{category.marginAvg} margin</span>}
        footer={<><span>{category.itemCount} items · {category.dailyVolume} / day</span><FormButton variant="quiet" onClick={() => navigate('/products')}>Configure Items</FormButton></>}>
        <p dir="auto">{category.arName}</p><p>{category.desc}</p>
      </ListingCard>)}</div>
      {!filtered.length && <div className="erp-listing-empty">No menus found.</div>}
    </div>
  </ListingPage>;
};
