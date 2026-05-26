import { useState, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, Package, Upload, CreditCard, User, Settings, LogOut,
  Search, Bell, Download, Plus, TrendingUp, Eye, Grid, MoreVertical,
  ArrowRight, Sparkles, Menu, X, Wallet, Filter, Edit2, ChevronLeft,
  ChevronRight, ArrowUp, Camera, LinkIcon, MapPin, Store, Settings2,
  ShieldCheck, Star, Lightbulb, CloudUpload, Bold, Italic, List,
  EyeOff, Trash2, ChevronDown, Banknote, Share2, Mail, IndianRupee,
} from 'lucide-react';

// ─────────────────────────── TYPES ───────────────────────────────────────────

enum Category { Ceramics = 'Ceramics', Textiles = 'Textiles', Furniture = 'Furniture', Lighting = 'Lighting', Decor = 'Decor' }
enum Currency { INR = 'INR', USD = 'USD', EUR = 'EUR', GBP = 'GBP' }

interface UploadProduct {
  id: string; name: string; category: Category; materials: string;
  description: string; price: number; currency: Currency; quantity: number;
  tags: string[]; imageUrl: string; artisanName: string; isNew: boolean;
}

interface CollectionProduct {
  id: string; name: string; description: string; price: number;
  status: 'Active' | 'Draft' | 'Sold Out'; imageUrl: string; category: string;
}

interface Transaction {
  id: string; orderId: string; date: string; product: string;
  image: string; amount: number; status: 'Shipped' | 'Processing' | 'Delivered' | 'Cancelled';
}

// ─────────────────────────── CONSTANTS ───────────────────────────────────────

const INR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const formatINR = (n: number) => INR.format(n);

const ARTISAN_NAME = 'Elena Rossi';
const ARTISAN_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNZE6PxTu7-3TbY0FAx77PfzEjm6A5stBJEQ3-9ByS1ueYwZ4jPLMl-UwRvD9tTyZwLkR-v_7eHzksyWGh9t5ueA6pIPa9EV97nPNk4BiU_hDEOj_CT_rEOtVflqQZJIm7R6mkGIGXwhoY2YUIYM1z5w3eukt02Agqmzw-7YsiTHW8suXKHiBqfoN_T_OZgXUgyNX8MTHuLtbkV1dD8OE4Q8HhrellSzuWcSPbj6Gw6nly-nbBNhJ0d8svb6jPSN3Mr1eOKGbG4A';
const COVER_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbgwmWgUNiiJs0POLPXkaqgjeAP-ZOexiLecBPPp0w-7mEkx1SQyXzjoAPRZ1XxHo1qItNNcb2E17Xx0Ym6c3DQPSHJME4-DX9H1VAVUvTGz3QRJMvNE8C_5_rECI8sgM9ELKcsK2E-GcUrOm5qUziRiahlppzN7NzjU_DvIImtlofCNiaw-FKa8hW7r8VKeGXjqaG4dmQLc35XcXa7Ao0PhAudEkCGv1UlECqrkby6jq2Fv4cI4YV903tih-ikJLpxqUgp_SUdA';
const DEFAULT_PRODUCT_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8Pf0rezUo5AngrqFkrDZVLpHJzVrVvYqn5vV81Y2bwMpxPXRE409a8CMufLOfT-TNfbQUaavaXYuMz47QapQVlAVUY8OM9ZYsSV_ABIkOdBiJ9w0rQZXLaPYdU1JaEd5iDfKhCMm5tLeroTJGM1h8uSZl7t-GAoZf9uYwOOVITVftIrSKn3SYgoHpv2L5Ou1ayFzp2sfwDI8wA-BPCpsoM3nSs5h5gnhCVH1zhpKzN_DHyYIGtXdTx7OEvicLB-JO3jfj4pznfA';

const INITIAL_UPLOAD: UploadProduct = {
  id: 'temp-id', name: 'Artisan Vase', category: Category.Ceramics,
  materials: 'Stoneware clay, Matte mineral glaze',
  description: 'Exquisite hand-thrown stoneware with a matte mineral finish...', price: 9999,
  currency: Currency.INR, quantity: 1, tags: ['Minimalist', 'Handmade'],
  imageUrl: DEFAULT_PRODUCT_IMG, artisanName: ARTISAN_NAME, isNew: true,
};

const COLLECTION_ITEMS: CollectionProduct[] = [
  { id: '1', name: 'Earth-Tone Ceramic Set', description: 'Hand-thrown stoneware with a matte glaze finish.', price: 15400, status: 'Active', category: 'Ceramics', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYavBH_Hlii_Eirrjwyb-Bl5J5Ep7Q6ROiBaNqh_3EohRbF9r5Rd48dsBfklgp_DCfBbB_O9NKS1RhNYFeU_1gEeWptpVidfAVtmBuZ1Hdx8wFfKfkwj0NmeaJNdqdzdlUQfJNUND8aaKfy80EqQmyF4kaTm7UEuSznMa40jjw2I5qT7ShRknj7z9RfDyPdjBSXiL1QVZMhnfAZ3wb4_ckIq9IQDeISN8gJReLLBQTHRFharMaWS3tW3oGDVPdD9UWszdKld-zVA' },
  { id: '2', name: 'Abstract Textile Wrap', description: 'Organic linen weave using traditional loom techniques.', price: 26600, status: 'Draft', category: 'Textiles', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6Bo5Km7U-Dn8LnT55B-ZScM-mvt04cxQxi4fEU_ofvXOY9e7kxNJRchOA-WGZZw2j1u_aZcauyhpqicM1tFneYOxiM6ZhomZOF897sciWIQWycpUz8m2bcO9QyunQMXM4bnQZ7RFDgCyxN6iHQNELw2R1l0f2stnyIt6rW3WM76y8fGCorrc--e62a01Jim_3sIM76hdsza6WUMiwhyb5qplh7GB9230bQfWwLgywigdBwPUyjnIu3ZTA4R51LNQKGDf-Ch6onQ' },
  { id: '3', name: 'Walnut Carved Platter', description: 'Sustainably sourced dark walnut with oil finish.', price: 17500, status: 'Sold Out', category: 'Woodwork', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjFN2cwrg2ES7ORksgogS-T5kbc31faZEpyhopV-4WAOCmGLdGiA5HW2earWoE3DrZZ8QfuL3ic4KFba9GzjsKIIZzJCbAptQBgXjJshoASMGD2elOBiCbs-hdVcV4zNl2L1ffCraxzVggVPJ0owDHw2xu-ouf2rfFzm74M4bRiI--LQa_JsZe3cPzuqeSFqR3lR0AtoXFjNbaveZ2MNx4O9WDnDrmxIxZWY0Z8_x7ckbX0NjGyGSM53rWWDpeNh0Nrdd_aLEp7Q' },
  { id: '4', name: 'Sage Glass Carafe', description: 'Bespoke glasswork inspired by ocean currents.', price: 12100, status: 'Active', category: 'Glass', imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARJP0FIpop_rZTfm2wEVXw5u5oqaPY2xoDFhn2YS_5YjeW9mUqnhfsbhUu_21QV2TIIYPwlDbJQtmGmcEQCEN0hYXLSmjkuOFCCPwSjWhQwg-pkf8dx9Q4u5SwLa2Rm5v8IU_keECiA_fhrfwylZ-y5mKR2tNOc5xIaU4ExcJz1TaW_k6wPj2xP86IFj6OIa_DBYmxSwRDr6LMJWIin5_Yp-76SDdVff-w4JA0NneCJzvYaxVAtkXXCNFxWN5UGMsjGQBib0ju3Q' },
];

const COLL_CATEGORIES = ['All Works', 'Ceramics', 'Textiles', 'Woodwork', 'Glass'];

const TRANSACTIONS: Transaction[] = [
  { id: '1', orderId: '#H-2034', date: 'Oct 12, 2023', product: 'Wabi-Sabi Stoneware Vase', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA257LoAzZW5fMhfHHdTVh0XNDwOJlAyuGGPS69JOcwGIe-rN1IPKtPVKod1STtUY9DyXsl4vWtBAboTsXV_J7liYb-RokzWQ3G2_DJn0f4T5TCvIIqwZUXUsGhJFm7zKxI0g39K42eFIC08VyfjJwNChG9fYjnqVPsuLCkj_oDJC2Q9g75FnD0JG1nPoHF7l7OSStGiRzy69XmfXcz4VpnkKdnSvMPIJk1yI1IuVLrqSmuxfTfFSNx96Ix5MkbNg_9piIjbAvX-A', amount: 10500, status: 'Shipped' },
  { id: '2', orderId: '#H-2035', date: 'Oct 14, 2023', product: 'Artisan Linen Throw', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxQeCH-Et2Kd2PF1I4omYze3Wj9cBbzM9an3xdQYgNkhhPhoxZ753NvnybFvAV7OjTMzvBdPGwPweg6-KQGvhDRMLgmPId8fH0c4-KZDtfVc1WDjOtXRQMGuNe_HDtB58lKzjfCTutTCLM58qjlYQAejEufol4et9Ai1NIH3CGgqTWVCkCqIz3CArMKTWjXeX513wLHJngDrmQsMfeuF8wcxpRDq26lNFFECtQGCOFltZ5yxYk4Au_a-JPuEy3W3qZIvuLwV9HjA', amount: 7000, status: 'Processing' },
  { id: '3', orderId: '#H-2036', date: 'Oct 15, 2023', product: 'Botanical Soy Candle Set', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOGrwrR3p9twiN7cjG5NJEGS5Phf-UT21aRiT-W7NgjfkcfcO9Z6-4kh0h5Lr7chC05G2OJIOLndeUSqSXpocFjNVYQ3E5NLBsN3bmcvjDV-5nbsBLrNh4V0apeehOiOmX6moF4okKPKp2LiNpnkMtidr8Gf-BwykGND1Ev3v204kaZTt-yjGp9RkhGsktXsx08d0KfdXp6IMOd_X7rawOjkZ-YRpjd1JrFJHODTQoCkZkDMU10z6BPW6NaKVW_YCHhyYxKBh6Cw', amount: 20400, status: 'Delivered' },
  { id: '4', orderId: '#H-2037', date: 'Oct 16, 2023', product: 'Abstract Ochre Canvas', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4J7P6F41HsI0k3JpSZMXMnIkcrE-Tx4wyUWNt4A2fI6NeowEBRW-WaFR6iMxxxF0-18hLXj7OBcauCCS039ysUuKAg6wCMQluLR4iFx5FI0oZysNl4-flzUZQb1_LTppARUERe_Pl3pfCCLOOm1sewxKkQzE966wkcLXU6gQk0JREcQr1Tsff24hz8bxpd7j_tKdSALT4NkeMDfIYcrtONP9kMy4mXZcD14nI-iXLfKXSXL-sAHy8G0B_OsHcdxM9nFlTeIQobA', amount: 45000, status: 'Cancelled' },
];

const REVENUE_DATA = [
  { month: 'JAN', value: 60 }, { month: 'FEB', value: 85 }, { month: 'MAR', value: 70 },
  { month: 'APR', value: 95 }, { month: 'MAY', value: 75 }, { month: 'JUN', value: 90 },
];

const COLL_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC1qTa25JVu9GD31AhkxH2ismA-65uT-RLhb-fhCu1umjDvUG-NGR0Dla-A32raBc_zM865NRDojcRMZzTLQaxhvrmKLAyPJIgE7SkO1TbMncEdSIKKhwygJduE4QYuyqK2h5--ZHIlJJIL8YG-fEGvzdmwEQ6nZHMWuQBafGzDoXmpqHI8JsSlUaMpmEGuSBMb3W57K3XLyYYp4tSDHX7wGOFLin55f1o3MPDGo4n5L1AT_8R7MfrKrj-gpY7gkpmLohC4CZKrew',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDRJE_9QHJeJbfHCDEiiS3Ls2p-1OA2ebvRer6pm4lfZBCWpF_9NW3T-F68RsP64OTeT9h2vaggCQFU56qTseyKEyNuOVBdAINM0IsilO3skFfq5vBw14xVar7xRB1SvPtKi8eOzrBYTT4aSvtzeFeA78ROJAMMfwubJjx9n7WLMEVmVBNwzp4H9ubbGkFVitaPKCunR5z_MhG1vRkbxpOLQ9ryRR2T4BN_U8ShP9LPY5Zz1wNgKDWeecPyxT9mFtGxDbg1jSY3og',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAIWfoXt0jFnE09K-ovcUcdZWN561b37i-3G6R_Tkd2IxWyChIZM4W5N4irX1DUR96btBySoYibgCmBgIqsmd8CyzZKt5M1vxRZF5YqEtrI12DmKQ7ouC87JsVorDlVTALeDmbuEhv6cz7oSd0ReZGzNY5VbcxP_L8wnVmck0fbOC5yAee4ygtap4iyMk1TBd4t3c83WMBKDJw69GG20EFaZdLWo0l9FB2lDJMI-gRcsq52F6xJy2XThep7kGSquvJDVrjqfMHB7w',
];

type PageId = 'overview' | 'collections' | 'upload' | 'sales' | 'profile';

const NAV_ITEMS: { id: PageId; label: string; icon: any }[] = [
  { id: 'overview',    label: 'Overview',       icon: LayoutDashboard },
  { id: 'collections', label: 'My Collection',  icon: Package },
  { id: 'upload',      label: 'Upload New',     icon: Upload },
  { id: 'sales',       label: 'Sales',          icon: CreditCard },
  { id: 'profile',     label: 'Profile',        icon: User },
];

// ─────────────────────────── SHARED SIDEBAR ──────────────────────────────────

function Sidebar({ active, setPage, onClose }: { active: PageId; setPage: (p: PageId) => void; onClose?: () => void }) {
  return (
    <aside className="flex flex-col h-full w-64 bg-surface-container-low border-r border-outline-variant/20 py-8">
      <div className="px-6 mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-primary font-bold leading-none">ho'ololi</h1>
          <p className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold mt-1 opacity-60">Artisan Dashboard</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden p-2 text-on-surface"><X className="w-5 h-5" /></button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => { setPage(id); onClose?.(); }}
            className={`w-full flex items-center gap-4 py-3.5 px-4 rounded-xl text-sm font-semibold transition-all border-r-4 ${
              active === id
                ? 'bg-secondary-container/40 text-primary border-primary'
                : 'text-on-surface-variant border-transparent hover:bg-secondary-container/20 hover:text-on-surface'
            }`}>
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-4 mt-auto pt-6 border-t border-outline-variant/20 space-y-1">
        <button className="w-full flex items-center gap-4 py-3 px-4 rounded-xl text-sm font-semibold text-on-surface-variant hover:bg-secondary-container/20 transition-all">
          <Settings className="w-4 h-4" /> Settings
        </button>
        <button className="w-full flex items-center gap-4 py-3 px-4 rounded-xl text-sm font-semibold text-on-surface-variant hover:bg-secondary-container/20 transition-all">
          <LogOut className="w-4 h-4" /> Logout
        </button>
        <button className="mt-4 w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-sm shadow-lg hover:opacity-90 transition-all active:scale-95">
          Contact Support
        </button>
      </div>
    </aside>
  );
}

// ─────────────────────────── SHARED TOPBAR ───────────────────────────────────

function TopBar({ onMenuClick, searchPlaceholder = 'Search...' }: { onMenuClick: () => void; searchPlaceholder?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-outline-variant/10 h-20 flex items-center justify-between px-6 md:px-10 shadow-sm">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={onMenuClick} className="md:hidden p-2 rounded-lg bg-surface-container-low shadow-sm">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative w-full max-w-sm hidden sm:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/50" />
          <input type="text" placeholder={searchPlaceholder}
            className="w-full bg-surface-container-low rounded-full py-2.5 pl-11 pr-5 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all border-none" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white" />
        </button>
        <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface">{ARTISAN_NAME}</p>
            <p className="text-xs text-on-surface-variant opacity-60">Master Potter</p>
          </div>
          <img src={ARTISAN_IMG} alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-primary-container/30 shadow-sm" />
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────── LAYOUT WRAPPER ──────────────────────────────────

function DashboardLayout({ active, setPage, children, searchPlaceholder }: {
  active: PageId; setPage: (p: PageId) => void; children: React.ReactNode; searchPlaceholder?: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-50 md:hidden" />
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <div className="hidden md:flex fixed inset-y-0 left-0 w-64 z-50">
        <Sidebar active={active} setPage={setPage} />
      </div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ x: -256 }} animate={{ x: 0 }} exit={{ x: -256 }} transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-y-0 left-0 w-64 z-50 md:hidden shadow-2xl">
            <Sidebar active={active} setPage={setPage} onClose={() => setSidebarOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <TopBar onMenuClick={() => setSidebarOpen(true)} searchPlaceholder={searchPlaceholder} />
        <main className="flex-1">
          {children}
        </main>

        {/* Shared Footer */}
        <footer className="bg-surface-container-low border-t border-outline-variant/20 mt-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <span className="font-serif text-2xl font-bold text-primary">ho'ololi</span>
              <p className="text-sm text-on-surface-variant leading-relaxed">Empowering artisans to transform living spaces through thoughtful design.</p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary mb-4 uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-2">{['Privacy Policy', 'Terms of Service', 'Contact Us', 'Press Kit'].map(l => (
                <li key={l}><a className="text-xs text-on-surface-variant hover:text-secondary transition-all" href="#">{l}</a></li>
              ))}</ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-primary mb-4 uppercase tracking-widest">Seller Support</h4>
              <ul className="space-y-2">{['Artisan Handbook', 'Photography Tips', 'Tax Guidelines'].map(l => (
                <li key={l}><a className="text-xs text-on-surface-variant hover:text-secondary transition-all" href="#">{l}</a></li>
              ))}</ul>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-primary mb-4 uppercase tracking-widest">Connect</h4>
                <div className="flex gap-4">
                  {[Share2, Mail, MapPin].map((Icon, i) => (
                    <button key={i} className="text-on-surface-variant hover:text-primary transition-colors"><Icon className="w-5 h-5" /></button>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-on-surface-variant mt-8 uppercase tracking-widest opacity-60">© 2024 ho'ololi. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile FAB */}
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => setPage('upload')}
        className="md:hidden fixed bottom-8 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center z-40">
        <Plus className="w-7 h-7" />
      </motion.button>
    </div>
  );
}

// ─────────────────────────── OVERVIEW PAGE ───────────────────────────────────

function OverviewPage({ setPage }: { setPage: (p: PageId) => void }) {
  const [mood, setMood] = useState('Calm');

  const stats = [
    { label: 'Total Sales', value: formatINR(1185000), change: '+12.5%', icon: <TrendingUp className="w-6 h-6" />, color: 'primary' },
    { label: 'Profile Views', value: '3,842', change: '+8.2%', icon: <Eye className="w-6 h-6" />, color: 'tertiary' },
    { label: 'Active Listings', value: '24', change: 'Manage All', icon: <Grid className="w-6 h-6" />, color: 'secondary' },
  ];

  const activities = [
    { id: 1, title: 'Terraform Tall Vase', subtitle: 'Order #88219 • Delivered to Oslo, NO', price: formatINR(28500), status: 'Completed', statusColor: 'text-secondary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKvOQSW5O3LB0G3_By0vS9kM2xW8EH5Qi7zHzGhUxQN52fGPV-_2D27AyINKxYGro7M_JpaQe53rqgBTShmvdXx-yBEOSWyTFW0m3F67gLxA0CcBAszulaPrcliBDDULCz8XEIi2dvAhm-ZxR-w17C-3dyMdR8mnmKy8jvwWzGS7dCnQpNThOiPul4f3wS5sbLWuwJOwc9lGW4iO3YfOhHjz51SBemyt7cHDER76Upyb5rbxVH-x1eAD9W1KwSQoSMnybNJotfbw' },
    { id: 2, title: 'Earthen Shallow Bowl (Set of 4)', subtitle: 'Order #88217 • Shipping to London, UK', price: formatINR(15400), status: 'In Transit', statusColor: 'text-primary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFCDQ-5MgxBcPwk-MsUIdV7HI_dcv-Puz06Y4egjIc7HvynsdjdeQ0kC-_MeS0tS6h9BwRUjypLWIm0KOPglHasFSnTYfi9uhIi5hUukDT4xAeUHEjEZaLjqXM1QueDY2bBm8HyeFKWf_U9UVkwW4Nw4m4_wa_Hes5VW0Ra-ald8q0Nj7X4dMzKTnOO-ODC8dg4f958eobU4yg84i9fPU3SnPpRrok6r3ZtC5kSBqx-RDxw2Aoe3dAAjWyFyXcS5xxGxaD0w2DGg' },
    { id: 3, title: 'New Follower', subtitle: 'Marcus Aurelius and 12 others followed your studio', time: '2h ago', type: 'notification' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      {/* Welcome */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-3">Welcome back, Elena</h2>
          <p className="text-lg text-on-surface-variant max-w-2xl opacity-70">Your collection "Earthen Echoes" is gaining momentum this week. You have 3 new orders ready for shipping.</p>
        </motion.div>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 border border-outline text-on-surface px-5 py-3 rounded-xl font-bold text-sm hover:bg-surface-container transition-all">
            <Download className="w-4 h-4" /> Export Stats
          </button>
          <button onClick={() => setPage('upload')} className="flex items-center gap-2 bg-primary text-on-primary px-5 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-primary/30 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> New Listing
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-outline-variant/10 shadow-sm group hover:-translate-y-1 transition-all duration-500">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-2xl ${stat.color === 'primary' ? 'bg-primary/10 text-primary' : stat.color === 'secondary' ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'}`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${stat.change.includes('+') ? 'bg-secondary-container/50 text-secondary' : 'text-primary'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-bold text-on-surface-variant opacity-60 mb-1">{stat.label}</p>
            <h3 className="font-serif text-3xl text-on-surface">{stat.value}</h3>
          </motion.div>
        ))}
      </section>

      {/* Activity + Tips */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl text-on-surface">Recent Activity</h3>
            <button onClick={() => setPage('sales')} className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">View Statement</button>
          </div>
          <div className="bg-white rounded-3xl border border-outline-variant/10 overflow-hidden shadow-sm divide-y divide-outline-variant/10">
            {activities.map((a) => (
              <div key={a.id} className="flex items-center gap-5 p-5 hover:bg-surface-container-low/30 transition-colors">
                {a.img ? <img src={a.img} alt={a.title} className="w-14 h-14 rounded-2xl object-cover shrink-0" />
                  : <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center text-on-surface-variant opacity-40 shrink-0"><User className="w-5 h-5" /></div>}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-on-surface truncate">{a.title}</h4>
                  <p className="text-xs text-on-surface-variant opacity-60 mt-0.5 truncate">{a.subtitle}</p>
                </div>
                <div className="text-right shrink-0">
                  {a.price && <p className="text-sm font-bold text-on-surface mb-0.5">{a.price}</p>}
                  {a.status && <p className={`text-xs font-bold ${a.statusColor}`}>{a.status}</p>}
                  {a.time && <p className="text-xs text-on-surface-variant opacity-40 font-bold">{a.time}</p>}
                </div>
                <button className="p-2 text-on-surface-variant/40 hover:text-on-surface transition-colors shrink-0"><MoreVertical className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-serif text-2xl text-on-surface">Studio Tips</h3>
          <div className="bg-white rounded-3xl border border-outline-variant/10 overflow-hidden shadow-sm group cursor-pointer">
            <div className="relative h-44 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&q=80&w=600" alt="Photography Tip"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Photography</span>
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-serif text-xl text-on-surface mb-2">Mastering Natural Light</h4>
              <p className="text-sm text-on-surface-variant opacity-70 mb-4 line-clamp-2">Learn how to use window lighting to capture the texture of your pottery without expensive gear.</p>
              <button className="flex items-center gap-2 text-sm font-bold text-on-surface group/btn">
                Read Article <ArrowRight className="w-4 h-4 text-primary group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="bg-secondary-container/40 p-7 rounded-3xl border border-secondary/10 relative overflow-hidden">
            <Sparkles className="w-7 h-7 text-secondary mb-3" />
            <h4 className="font-serif text-xl text-on-surface mb-2">AI Tagging Preview</h4>
            <p className="text-sm text-on-surface-variant opacity-70 mb-5">Our new AI tool automatically suggests SEO tags for your listings based on your photos.</p>
            <button className="bg-secondary text-on-secondary px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:opacity-90 transition-all active:scale-95">Try Beta</button>
          </div>
        </div>
      </section>

      {/* Mood Switcher */}
      <section className="pt-10 border-t border-outline-variant/10 flex flex-col items-center pb-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant opacity-40 mb-4">Dashboard Mood</p>
        <div className="bg-surface-container p-1.5 rounded-2xl flex gap-1 shadow-inner">
          {['Calm', 'Energetic', 'Professional'].map((m) => (
            <button key={m} onClick={() => setMood(m)}
              className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-widest transition-all ${mood === m ? 'bg-white text-on-surface shadow-sm scale-105' : 'text-on-surface-variant hover:text-on-surface'}`}>
              {m}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────── COLLECTIONS PAGE ────────────────────────────────

function ProductCard({ product }: { product: CollectionProduct }) {
  const isSoldOut = product.status === 'Sold Out';
  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -4 }}
      className="group bg-white rounded-[28px] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col border border-outline-variant/10">
      <div className="relative aspect-square overflow-hidden">
        <img src={product.imageUrl} alt={product.name} className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isSoldOut ? 'grayscale-[30%] opacity-80' : ''}`} />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.status === 'Active' ? 'bg-secondary text-white' : product.status === 'Draft' ? 'bg-outline-variant/20 text-on-surface-variant' : 'bg-on-surface text-white'}`}>
            {product.status}
          </span>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-xl font-semibold text-on-surface mb-1">{product.name}</h3>
          <p className="text-sm text-on-surface-variant opacity-80">{product.description}</p>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</span>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-surface transition-colors text-on-surface-variant"><Edit2 className="w-4 h-4" /></button>
            <button className="p-2 rounded-full hover:bg-surface transition-colors text-on-surface-variant"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CollectionsPage({ setPage }: { setPage: (p: PageId) => void }) {
  const [activeCategory, setActiveCategory] = useState('All Works');
  const [searchQuery, setSearchQuery] = useState('');
  const filtered = COLLECTION_ITEMS.filter(p =>
    (activeCategory === 'All Works' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <section className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-on-surface mb-3">My Collection</h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">Manage your handcrafted masterpieces and keep your portfolio up to date.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {COLL_CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-sm ${activeCategory === cat ? 'bg-secondary text-white' : 'bg-white text-on-surface-variant hover:bg-outline-variant/10'}`}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.div whileHover={{ y: -4 }} onClick={() => setPage('upload')}
          className="group aspect-[4/5] flex flex-col items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary bg-white rounded-[28px] transition-all cursor-pointer shadow-sm hover:shadow-lg">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <Plus className="text-primary w-7 h-7" />
          </div>
          <span className="font-serif text-xl font-semibold text-primary">Upload New</span>
          <p className="text-sm text-on-surface-variant mt-2 px-8 text-center opacity-70">Add a new creation to your portfolio</p>
        </motion.div>
        <AnimatePresence>
          {filtered.map(product => <ProductCard key={product.id} product={product} />)}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 pt-10 flex flex-col items-center border-t border-outline-variant/20">
        <p className="text-sm text-on-surface-variant mb-5 italic opacity-60">Showing {filtered.length} of {COLLECTION_ITEMS.length} products</p>
        <div className="flex gap-3">
          <button className="w-11 h-11 rounded-full flex items-center justify-center border border-outline-variant text-on-surface-variant opacity-30 cursor-not-allowed"><ChevronLeft className="w-4 h-4" /></button>
          <button className="w-11 h-11 rounded-full flex items-center justify-center bg-primary text-white font-bold shadow-md">1</button>
          <button className="w-11 h-11 rounded-full flex items-center justify-center border border-outline-variant text-on-surface-variant hover:bg-outline-variant/10 transition-colors"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────── UPLOAD PAGE ─────────────────────────────────────

function UploadPage() {
  const [product, setProduct] = useState<UploadProduct>(INITIAL_UPLOAD);
  const [tagInput, setTagInput] = useState('');

  const update = (updates: Partial<UploadProduct>) => setProduct(p => ({ ...p, ...updates }));
  const addTag = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!product.tags.includes(tagInput.trim())) update({ tags: [...product.tags, tagInput.trim()] });
      setTagInput('');
    }
  };
  const removeTag = (tag: string) => update({ tags: product.tags.filter(t => t !== tag) });
  const currencySymbols: Record<Currency, string> = { [Currency.INR]: '₹', [Currency.USD]: '$', [Currency.EUR]: '€', [Currency.GBP]: '£' };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-12 py-10">
      <section className="mb-10">
        <motion.div initial={{ width: 0 }} animate={{ width: 40 }} className="h-1 bg-primary mb-5 rounded-full" />
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-on-surface mb-2">Upload New Product</h1>
        <p className="text-on-surface-variant text-lg opacity-80">Share your latest creation with the ho'ololi community.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image drop zone */}
          <motion.div whileHover={{ borderColor: 'var(--color-primary)' }}
            className="group relative flex flex-col items-center justify-center p-12 border-2 border-dashed border-outline-variant rounded-3xl bg-surface-container-lowest transition-all cursor-pointer hover:shadow-md">
            <CloudUpload className="w-12 h-12 text-outline mb-4 group-hover:text-primary transition-colors" />
            <h3 className="font-serif text-2xl text-on-surface mb-2">Drag and drop high-res photos</h3>
            <p className="text-on-surface-variant text-sm text-center max-w-sm opacity-70">Supports JPEG, PNG, or TIFF. At least 2400px wide recommended.</p>
            <button className="mt-6 px-7 py-2.5 border border-primary text-primary font-bold text-sm rounded-full hover:bg-primary/5 transition-colors active:scale-95">
              Select from Computer
            </button>
          </motion.div>

          {/* Details */}
          <div className="space-y-6 bg-surface-container-lowest/50 p-6 md:p-8 rounded-3xl border border-outline-variant/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-widest">Product Name</label>
                <input className="w-full px-4 py-3 rounded-xl border border-outline/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white shadow-sm transition-all"
                  placeholder="e.g., Hand-Thrown Sage Vase" value={product.name} onChange={e => update({ name: e.target.value })} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-widest">Category</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-xl border border-outline/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white shadow-sm appearance-none cursor-pointer transition-all"
                    value={product.category} onChange={e => update({ category: e.target.value as Category })}>
                    {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-widest">Materials</label>
              <input className="w-full px-4 py-3 rounded-xl border border-outline/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white shadow-sm transition-all"
                placeholder="e.g., Stoneware clay, Matte mineral glaze" value={product.materials} onChange={e => update({ materials: e.target.value })} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-widest">Description</label>
              <div className="border border-outline/20 rounded-2xl overflow-hidden bg-white shadow-sm focus-within:border-primary transition-all">
                <div className="flex gap-2 p-2.5 border-b border-outline/10 bg-surface-container-low/50">
                  {[Bold, Italic, List].map((Icon, i) => (
                    <button key={i} className="p-1.5 hover:bg-surface-variant rounded transition-colors text-on-surface-variant hover:text-primary"><Icon className="w-4 h-4" /></button>
                  ))}
                </div>
                <textarea className="w-full px-5 py-4 focus:outline-none resize-none bg-transparent text-on-surface text-sm leading-relaxed" rows={5}
                  placeholder="Describe the story and craftsmanship behind this piece..."
                  value={product.description} onChange={e => update({ description: e.target.value })} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Price', field: 'price', type: 'number', value: product.price, onChange: (v: string) => update({ price: Number(v) }) },
                { label: 'Quantity', field: 'quantity', type: 'number', value: product.quantity, onChange: (v: string) => update({ quantity: Number(v) }) },
              ].map(({ label, type, value, onChange }) => (
                <div key={label} className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest">{label}</label>
                  <input type={type} className="w-full px-4 py-3 rounded-xl border border-outline/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white shadow-sm transition-all"
                    value={value} onChange={e => onChange(e.target.value)} />
                </div>
              ))}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-widest">Currency</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-xl border border-outline/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none bg-white shadow-sm appearance-none cursor-pointer transition-all"
                    value={product.currency} onChange={e => update({ currency: e.target.value as Currency })}>
                    {Object.values(Currency).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-outline pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-secondary uppercase tracking-widest">Tags (Press Enter to add)</label>
              <div className="flex flex-wrap gap-2 p-3 border border-outline/20 rounded-xl min-h-[52px] bg-white shadow-sm focus-within:border-primary transition-all">
                <AnimatePresence>
                  {product.tags.map(tag => (
                    <motion.span key={tag} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="hover:bg-on-secondary-container/10 rounded-full p-0.5 transition-colors"><X className="w-3 h-3" /></button>
                    </motion.span>
                  ))}
                </AnimatePresence>
                <input className="flex-1 outline-none border-none focus:ring-0 bg-transparent min-w-[120px] text-sm"
                  placeholder={product.tags.length === 0 ? 'Add keywords...' : ''} value={tagInput}
                  onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} />
              </div>
            </div>
          </div>

          {/* Action bar inside upload page */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-outline-variant/10 rounded-2xl px-6 py-4 shadow-sm sticky bottom-4">
            <button onClick={() => { if (confirm('Discard all changes?')) setProduct(INITIAL_UPLOAD); }}
              className="flex items-center gap-2 text-on-surface-variant hover:text-error font-semibold text-sm transition-colors">
              <Trash2 className="w-4 h-4" /> Discard Changes
            </button>
            <div className="flex items-center gap-3">
              <button onClick={() => alert('Saved as draft!')}
                className="px-6 py-2.5 rounded-full border-2 border-secondary text-secondary text-sm font-bold hover:bg-secondary/5 transition-all">
                Save as Draft
              </button>
              <button onClick={() => alert(`Published "${product.name}"!`)}
                className="px-7 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
                Publish to Marketplace
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-24 space-y-4">
          <h4 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
            <Eye className="w-4 h-4" /> Live Preview
          </h4>
          <motion.div layout className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xl border border-outline-variant/10 group">
            <div className="aspect-[4/5] relative overflow-hidden bg-surface-container-low">
              <AnimatePresence mode="wait">
                <motion.img key={product.imageUrl} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  alt="Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={product.imageUrl} />
              </AnimatePresence>
              {product.isNew && (
                <div className="absolute top-4 right-4">
                  <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[10px] font-bold shadow-sm uppercase tracking-wider">New</span>
                </div>
              )}
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-start gap-3">
                <h3 className="font-serif text-xl text-on-surface leading-tight">{product.name || 'Unnamed Product'}</h3>
                <span className="text-base text-primary font-bold whitespace-nowrap">{currencySymbols[product.currency]}{product.price.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-3 italic opacity-80">{product.description || 'Provide a description...'}</p>
              <div className="flex items-center gap-2 pt-3 border-t border-outline-variant/10">
                <div className="w-6 h-6 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="text-[10px] font-bold text-secondary">ER</span>
                </div>
                <span className="text-xs text-secondary font-semibold">By {product.artisanName}</span>
              </div>
            </div>
          </motion.div>
          <div className="p-4 bg-surface-container-low rounded-2xl text-xs text-on-surface-variant italic leading-relaxed border border-outline-variant/5">
            Tip: Natural lighting photos increase sales by up to 40% in our marketplace.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────── SALES PAGE ──────────────────────────────────────

function SalesPage() {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-10">
      <section>
        <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="font-serif text-4xl md:text-5xl font-bold text-on-surface mb-2">Sales Analytics</motion.h2>
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Track your artistic growth and manage your earnings with a refined perspective.
        </motion.p>
      </section>

      {/* Stats + Chart */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="flex flex-col gap-6">
          {[
            { title: 'Available for Withdrawal', value: formatINR(355825), type: 'available' as const },
            { title: 'Total Earned', value: formatINR(2065186), type: 'lifetime' as const, trend: '12% increase from last month' },
          ].map(({ title, value, type, trend }) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl p-7 shadow-sm border border-black/5 hover:shadow-md transition-shadow ${type === 'available' ? 'bg-surface-container-highest' : 'bg-secondary-container'}`}>
              <div className="flex justify-between items-start mb-5">
                <div className={`p-3 rounded-xl ${type === 'available' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                  {type === 'available' ? <Wallet className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{type === 'available' ? 'Available' : 'Lifetime'}</span>
              </div>
              <h3 className="text-sm font-medium text-on-surface-variant mb-1">{title}</h3>
              <div className="text-2xl md:text-3xl font-bold tracking-tight text-on-surface">{value}</div>
              {type === 'available' ? (
                <button className="mt-6 w-full bg-primary text-white py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm">Request Payout</button>
              ) : trend && (
                <p className="text-xs font-medium mt-2 flex items-center gap-1 text-secondary"><ArrowUp className="w-3 h-3" strokeWidth={3} />{trend}</p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
          className="xl:col-span-2 bg-white rounded-2xl p-8 border border-black/5 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold">Revenue Trend</h3>
              <p className="text-sm text-on-surface-variant mt-1">Monthly performance overview</p>
            </div>
            <select className="bg-surface-container-low border border-black/5 rounded-lg px-4 py-2 text-xs font-bold outline-none cursor-pointer hover:bg-black/5 transition-colors">
              <option>Last 6 Months</option><option>Last Year</option>
            </select>
          </div>
          <div className="h-56 flex items-end justify-between gap-3 px-1">
            {REVENUE_DATA.map((item, i) => (
              <div key={item.month} className="flex flex-col items-center gap-3 w-full">
                <div className="w-full bg-black/5 rounded-t-lg relative group h-full">
                  <motion.div initial={{ height: 0 }} animate={{ height: `${item.value}%` }} transition={{ delay: i * 0.1, duration: 1, ease: 'easeOut' }}
                    className="absolute bottom-0 w-full rounded-t-lg group-hover:brightness-110 transition-all"
                    style={{ backgroundColor: i % 2 === 0 ? 'var(--color-tertiary-container)' : 'var(--color-secondary-container)' }} />
                </div>
                <span className="text-[10px] font-bold text-on-surface-variant tracking-wider">{item.month}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Transactions */}
      <section className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm">
        <div className="p-7 border-b border-black/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <div>
            <h3 className="text-xl font-bold">Recent Transactions</h3>
            <p className="text-sm text-on-surface-variant mt-1">Overview of your latest artisan sales</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-lg border border-black/5 text-xs font-bold flex items-center gap-2 hover:bg-surface-container transition-colors"><Filter className="w-3 h-3" /> Filter</button>
            <button className="px-4 py-2 rounded-lg border border-black/5 text-xs font-bold flex items-center gap-2 hover:bg-surface-container transition-colors"><Download className="w-3 h-3" /> Export</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low">
                {['Order ID', 'Date', 'Product', 'Amount', 'Status', ''].map(h => (
                  <th key={h} className={`px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest ${h === '' ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {TRANSACTIONS.map(tx => (
                <tr key={tx.id} className="hover:bg-surface-container-low/40 transition-colors group">
                  <td className="px-6 py-5 text-sm font-bold text-primary">{tx.orderId}</td>
                  <td className="px-6 py-5 text-sm text-on-surface-variant">{tx.date}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container shrink-0">
                        <img src={tx.image} alt={tx.product} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-sm font-semibold">{tx.product}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-bold">{formatINR(tx.amount)}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      tx.status === 'Shipped' || tx.status === 'Delivered' ? 'bg-secondary-container text-secondary' :
                      tx.status === 'Processing' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-red-50 text-red-600'
                    }`}>{tx.status}</span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><MoreVertical className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-5 bg-surface-container-low flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xs font-medium text-on-surface-variant">Showing 4 of 128 transactions</span>
          <div className="flex gap-2">
            {[<ChevronLeft className="w-4 h-4" />, '1', '2', '3', <ChevronRight className="w-4 h-4" />].map((item, i) => (
              <button key={i} className={`w-9 h-9 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${i === 1 ? 'bg-primary text-white shadow-sm' : 'border border-black/5 hover:bg-white'}`}>{item}</button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────── PROFILE PAGE ────────────────────────────────────

function ProfilePage() {
  const [displayName, setDisplayName] = useState('Elena Rossi Ceramics');
  const [bio, setBio] = useState('Based in the hills of Tuscany, I create contemporary ceramic pieces that blend ancient techniques with minimalist modern forms. My work is inspired by the textures of the Mediterranean landscape.');
  const [location, setLocation] = useState('Siena, Italy');
  const [website, setWebsite] = useState('elenarossi.com');
  const [acceptCommissions, setAcceptCommissions] = useState(true);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h2 className="font-serif text-4xl text-on-surface mb-2 font-bold">Artisan Profile Settings</h2>
        <p className="text-lg text-on-surface-variant max-w-2xl opacity-80">Manage your public presence, shop defaults, and personal account details.</p>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Forms */}
        <div className="lg:col-span-7 space-y-10">
          {/* Public Profile */}
          <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-surface-container-lowest p-7 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-7">
              <User className="text-primary w-5 h-5" />
              <h3 className="font-serif text-2xl text-on-surface font-semibold">Public Profile</h3>
            </div>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="relative group shrink-0">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary-container shadow-lg">
                    <img src={ARTISAN_IMG} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-lg hover:scale-110 transition-transform">
                    <Camera className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex-1 w-full">
                  <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Display Name</label>
                  <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
                    className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface font-medium" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Artisan Bio</label>
                <textarea rows={4} value={bio} onChange={e => setBio(e.target.value)}
                  className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface leading-relaxed resize-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: 'Studio Location', value: location, onChange: setLocation, icon: <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60" /> },
                  { label: 'Portfolio Website', value: website, onChange: setWebsite, icon: <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60" /> },
                ].map(({ label, value, onChange, icon }) => (
                  <div key={label}>
                    <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">{label}</label>
                    <div className="relative">
                      {icon}
                      <input type="text" value={value} onChange={e => onChange(e.target.value)}
                        className="w-full bg-surface border border-outline-variant/30 rounded-xl pl-10 pr-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface font-medium" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Shop Preferences */}
          <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-surface-container-lowest p-7 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-7">
              <Store className="text-primary w-5 h-5" />
              <h3 className="font-serif text-2xl text-on-surface font-semibold">Shop Preferences</h3>
            </div>
            <div className="space-y-5">
              <div className="flex items-center justify-between p-5 rounded-2xl bg-secondary-container/10 border border-secondary/5">
                <div>
                  <p className="font-bold text-on-surface text-sm">Accept Commission Requests</p>
                  <p className="text-xs text-on-surface-variant opacity-80 mt-1">Allow buyers to contact you for custom work.</p>
                </div>
                <button onClick={() => setAcceptCommissions(!acceptCommissions)}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${acceptCommissions ? 'bg-primary' : 'bg-outline-variant/40'}`}>
                  <motion.div animate={{ x: acceptCommissions ? 24 : 4 }} className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </button>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Standard Lead Time</label>
                <select defaultValue="4-6 Weeks" className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary outline-none transition-all text-on-surface font-medium appearance-none">
                  <option>2-3 Weeks</option><option>4-6 Weeks</option><option>8+ Weeks</option>
                </select>
              </div>
            </div>
          </motion.section>

          {/* Membership */}
          <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-surface-container-lowest p-7 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-7">
              <IndianRupee className="text-primary w-5 h-5" />
              <h3 className="font-serif text-2xl text-on-surface font-semibold">Membership & Pricing</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl border-2 border-primary/10 bg-primary/5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Current Plan</p>
                    <h4 className="font-serif text-xl text-on-surface font-bold">Pro Artisan</h4>
                  </div>
                  <div className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Active</div>
                </div>
                <p className="text-2xl font-bold text-on-surface mb-3">₹1,499<span className="text-sm font-normal text-on-surface-variant">/mo</span></p>
                <ul className="space-y-2 mb-5">
                  {['Unlimited Collections', '0% Commission on Sales'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <ShieldCheck className="w-3.5 h-3.5 text-secondary shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">Switch Plan <ArrowRight className="w-3.5 h-3.5" /></button>
              </div>
              <div className="p-5 rounded-2xl border border-outline-variant/20 bg-white">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Standard Fees</p>
                <h4 className="font-serif text-xl text-on-surface font-bold mb-4">Transaction Fees</h4>
                <div className="space-y-3">
                  {[['Platform Fee', '₹0.00'], ['Payment Processing', '2.5% + ₹5.00']].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm"><span className="text-on-surface-variant">{k}</span><span className="font-bold text-on-surface">{v}</span></div>
                  ))}
                  <div className="pt-3 border-t border-outline-variant/10">
                    <p className="text-xs text-on-surface-variant italic leading-relaxed">*All payouts processed in INR to your linked bank account within 3-5 business days.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Account Settings */}
          <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="bg-surface-container-lowest p-7 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center gap-3 mb-7">
              <Settings2 className="text-primary w-5 h-5" />
              <h3 className="font-serif text-2xl text-on-surface font-semibold">Account Settings</h3>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">Email Address</label>
                <input type="email" defaultValue="elena@rossi-artisan.com"
                  className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary outline-none transition-all text-on-surface" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[{ label: 'Current Password', placeholder: '••••••••' }, { label: 'New Password', placeholder: 'Leave blank to keep current' }].map(({ label, placeholder }) => (
                  <div key={label}>
                    <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-widest">{label}</label>
                    <input type="password" placeholder={placeholder} defaultValue={label === 'Current Password' ? '••••••••' : undefined}
                      className="w-full bg-surface border border-outline-variant/30 rounded-xl px-4 py-3 focus:border-primary outline-none transition-all text-on-surface" />
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <div className="flex flex-col sm:flex-row justify-end gap-4 pb-10">
            <button className="px-7 py-3.5 rounded-xl font-bold text-secondary border-2 border-secondary hover:bg-secondary-container/20 transition-all">Cancel Changes</button>
            <button className="px-7 py-3.5 rounded-xl font-bold bg-primary text-white shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all">Save All Changes</button>
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Public Preview</span>
              <button className="flex items-center gap-1.5 text-primary text-xs font-bold hover:underline uppercase tracking-wider"><Eye className="w-3.5 h-3.5" /> View Live Store</button>
            </div>
            <motion.div layout className="bg-white rounded-[28px] overflow-hidden shadow-xl border border-outline-variant/10">
              <div className="relative h-40 bg-surface-container overflow-hidden">
                <img src={COVER_URL} alt="Cover" className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700" />
                <div className="absolute -bottom-9 left-6">
                  <div className="w-18 h-18 rounded-full border-4 border-white shadow-xl overflow-hidden" style={{ width: 72, height: 72 }}>
                    <img src={ARTISAN_IMG} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              <div className="pt-14 pb-8 px-7">
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <h4 className="font-serif text-xl text-on-surface mb-1 font-bold">{displayName}</h4>
                    <div className="flex items-center gap-1.5 text-on-surface-variant text-sm opacity-70">
                      <MapPin className="w-3.5 h-3.5" /><span>{location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-tertiary-container/20 px-2.5 py-1 rounded-full text-tertiary">
                    <Star className="w-3 h-3 fill-current" /><span className="text-xs font-black">4.9</span>
                  </div>
                </div>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic opacity-90 line-clamp-3">"{bio}"</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-black text-on-surface-variant uppercase tracking-[0.15em]">
                    <span>Latest Collections</span>
                    <button className="text-primary hover:underline">Shop All</button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {COLL_IMGS.map((url, i) => (
                      <div key={i} className="aspect-square bg-surface-container rounded-xl overflow-hidden group cursor-pointer">
                        <img src={url} alt={`Coll ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                </div>
                <button className="w-full mt-7 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-primary/30 active:scale-[0.98] transition-all">
                  Visit Full Shop <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
            <div className="p-5 bg-secondary-container/20 rounded-2xl border border-secondary/10 flex gap-4">
              <div className="p-2.5 bg-secondary/10 rounded-xl h-fit"><Lightbulb className="w-5 h-5 text-secondary" /></div>
              <div>
                <h5 className="font-bold text-on-surface text-sm mb-1 uppercase tracking-wider">Artisan Tip</h5>
                <p className="text-sm text-on-surface-variant leading-relaxed opacity-90">Profiles with a complete bio and studio location see 35% more engagement from premium interior designers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────── ROOT APP ────────────────────────────────────────

const CSS_VARS = `
  @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;600;700&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');

  :root {
    --color-primary: #9f402d;
    --color-on-primary: #ffffff;
    --color-primary-container: #ffdad3;
    --color-on-primary-container: #3e0500;
    --color-secondary: #4e635a;
    --color-on-secondary: #ffffff;
    --color-secondary-container: #cee5da;
    --color-on-secondary-container: #0b1f18;
    --color-tertiary: #765a05;
    --color-on-tertiary: #ffffff;
    --color-tertiary-container: #ffdf96;
    --color-on-tertiary-container: #251a00;
    --color-tertiary-fixed: #ffdf96;
    --color-on-tertiary-fixed: #251a00;
    --color-error: #ba1a1a;
    --color-surface: #f9f9ff;
    --color-on-surface: #001b3c;
    --color-on-surface-variant: #56423e;
    --color-surface-container-low: #f5f5f0;
    --color-surface-container: #e7eeff;
    --color-surface-container-high: #dee8ff;
    --color-surface-container-highest: #d5e3ff;
    --color-surface-container-lowest: #ffffff;
    --color-outline: #89726d;
    --color-outline-variant: #ddc0ba;
    --color-background: #f9f9ff;
    --color-primary-fixed: #ffdad3;
  }

  * { box-sizing: border-box; }

  body {
    font-family: 'Be Vietnam Pro', sans-serif;
    background: var(--color-surface);
    color: var(--color-on-surface);
    -webkit-font-smoothing: antialiased;
    margin: 0;
  }

  .font-serif { font-family: 'Libre Caslon Text', serif; }

  /* Tailwind-compatible color utilities */
  .bg-surface { background-color: var(--color-surface); }
  .bg-surface-container-low { background-color: var(--color-surface-container-low); }
  .bg-surface-container { background-color: var(--color-surface-container); }
  .bg-surface-container-lowest { background-color: var(--color-surface-container-lowest); }
  .bg-surface-container-highest { background-color: var(--color-surface-container-highest); }
  .bg-primary { background-color: var(--color-primary); }
  .bg-secondary { background-color: var(--color-secondary); }
  .bg-secondary-container { background-color: var(--color-secondary-container); }
  .bg-tertiary-container { background-color: var(--color-tertiary-container); }
  .bg-tertiary-fixed { background-color: var(--color-tertiary-fixed); }
  .text-primary { color: var(--color-primary); }
  .text-secondary { color: var(--color-secondary); }
  .text-tertiary { color: var(--color-tertiary); }
  .text-on-surface { color: var(--color-on-surface); }
  .text-on-surface-variant { color: var(--color-on-surface-variant); }
  .text-on-primary { color: var(--color-on-primary); }
  .text-on-secondary { color: var(--color-on-secondary); }
  .text-on-secondary-container { color: var(--color-on-secondary-container); }
  .text-on-tertiary-fixed { color: var(--color-on-tertiary-fixed); }
  .text-error { color: var(--color-error); }
  .border-primary { border-color: var(--color-primary); }
  .border-secondary { border-color: var(--color-secondary); }
  .border-outline { border-color: var(--color-outline); }
  .border-outline-variant { border-color: var(--color-outline-variant); }
  .ring-primary { --tw-ring-color: var(--color-primary); }
  .focus\\:border-primary:focus { border-color: var(--color-primary); }
  .focus\\:ring-primary:focus { --tw-ring-color: var(--color-primary); }
`;

const PAGE_SEARCH: Record<PageId, string> = {
  overview: 'Search orders or listings...',
  collections: 'Search collection...',
  upload: 'Upload New Product',
  sales: 'Search orders or products...',
  profile: 'Search settings...',
};

export default function App() {
  const [page, setPage] = useState<PageId>('overview');

  const pages: Record<PageId, React.ReactNode> = {
    overview:    <OverviewPage setPage={setPage} />,
    collections: <CollectionsPage setPage={setPage} />,
    upload:      <UploadPage />,
    sales:       <SalesPage />,
    profile:     <ProfilePage />,
  };

  return (
    <>
      <style>{CSS_VARS}</style>
      <DashboardLayout active={page} setPage={setPage} searchPlaceholder={PAGE_SEARCH[page]}>
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {pages[page]}
          </motion.div>
        </AnimatePresence>
      </DashboardLayout>
    </>
  );
}