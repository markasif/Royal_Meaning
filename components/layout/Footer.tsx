import Link from "next/link";
import Logo from "../ui/Logo";
export default function Footer(){

    return(
         <footer className="w-full bg-[#E3DDCF] dark:bg-[#121412] text-forest-950 dark:text-white pt-6 md:pt-8 lg:pt-10 xl:pt-12 pb-8 border-t border-[#d2cbba]/30 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12 pb-6 md:pb-8 lg:pb-10 xl:pb-12 border-b border-[#d2cbba]/30 dark:border-white/10 text-xs font-bold text-forest-750 dark:text-forest-200">
          {/* Brand Info */}
          <div className="space-y-4">
            <Logo showText={true} inverseColors={false} className="h-16 w-auto" />
            <p className="text-[11px] text-forest-700 dark:text-forest-300 leading-relaxed font-normal">
              Premium tailored flax linens and signature matching outfits. Inspired by the quiet harmony of the forest.
            </p>
          </div>

          {/* Shop links */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black tracking-widest uppercase text-forest-950 dark:text-white">Collections</h4>
            <div className="flex flex-col gap-2.5">
              <Link href="#catalog-section" className="hover:text-gold-550 transition-colors">Father & Son Matching</Link>
              <Link href="#catalog-section" className="hover:text-gold-550 transition-colors">Men's Apparel</Link>
              <Link href="#catalog-section" className="hover:text-gold-550 transition-colors">Women's Collection</Link>
              <Link href="#catalog-section" className="hover:text-gold-550 transition-colors">Child's Collection</Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black tracking-widest uppercase text-forest-950 dark:text-white">Guest Care</h4>
            <div className="flex flex-col gap-2.5 font-normal">
              <Link href="#" className="hover:text-gold-550 transition-colors">Track Order</Link>
              <Link href="#" className="hover:text-gold-550 transition-colors">Returns & Exchanges</Link>
              <Link href="#" className="hover:text-gold-550 transition-colors">Sizing Chart Guide</Link>
              <Link href="#" className="hover:text-gold-550 transition-colors">Store Locations</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black tracking-widest uppercase text-forest-950 dark:text-white">Royal Newsletter</h4>
            <p className="text-[11px] text-forest-700 dark:text-forest-300 leading-relaxed font-normal">
              Subscribe to get updates on private drops, member-only sizing, and seasonal launches.
            </p>
            <div className="flex gap-2 w-full pt-1.5">
              <input
                type="email"
                placeholder="Enter email..."
                className="bg-white dark:bg-forest-950 border border-[#d2cbba]/60 dark:border-white/15 px-3.5 py-2.5 rounded-lg text-forest-950 dark:text-white placeholder-forest-400/80 dark:placeholder-white/40 focus:outline-none focus:border-forest-950 dark:focus:border-white w-full text-[11px]"
              />
              <button className="px-4 py-2.5 bg-[#b25a38] hover:bg-[#964a2e] text-white font-black uppercase text-[10px] tracking-wider rounded-lg transition-colors cursor-pointer">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* copyright and legal */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-2 md:pt-6 lg:pt-6 xl:pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-forest-600 dark:text-forest-400 font-bold gap-4">
          <p>© {new Date().getFullYear()} ROYAL MEANING Inc. Woven with Linen Forest. All rights reserved.</p>
          <div className="flex gap-6 font-normal">
            <Link href="#" className="hover:text-gold-550 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold-550 transition-colors">Terms of Use</Link>
            <Link href="#" className="hover:text-gold-550 transition-colors">Accessibility</Link>
          </div>
        </div>
      </footer>
    )
}