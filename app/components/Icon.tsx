import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { LuArrowLeft, LuArrowRight, LuCheck, LuGlobe, LuLeaf, LuMail, LuMenu, LuMonitor, LuPackage, LuPhone, LuPlus, LuReceipt, LuShieldCheck, LuShirt, LuShoppingBasket, LuSmartphone, LuStore, LuTruck, LuUsers, LuWallet, LuX } from "react-icons/lu";

const icons = {
  github: FaGithub, linkedin: FaLinkedin, whatsapp: FaWhatsapp, portfolio: LuGlobe, mail: LuMail, call: LuPhone,
  next: LuArrowRight, previous: LuArrowLeft, check: LuCheck, plus: LuPlus, menu: LuMenu, close: LuX,
  phone: LuSmartphone, basket: LuShoppingBasket, store: LuStore, shirt: LuShirt, leaf: LuLeaf,
  pos: LuMonitor, parcel: LuPackage, receipt: LuReceipt, truck: LuTruck, wallet: LuWallet, users: LuUsers, shield: LuShieldCheck,
};
export type IconName = keyof typeof icons;

/** Icons go by name, so server pages can pass them to client components. */
export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const Svg = icons[name];
  return <Svg aria-hidden className={`shrink-0 ${className}`} />;
}
