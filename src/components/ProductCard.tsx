import Button from "./ui/Button";

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  pictureURL: string;
  onClickBuy: () => void;
  disabled?: boolean;
}

const ProductCard = ({ name, description, price, pictureURL, onClickBuy, disabled }: ProductCardProps) => (
  <article className="group overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/95 shadow-glow transition hover:-translate-y-1 hover:border-slate-700">
    <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
      <img
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        src={pictureURL}
        alt={name}
      />
    </div>
    <div className="space-y-4 p-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Premium Pie</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">{name}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="block text-sm text-slate-400">Price</span>
          <p className="mt-1 text-2xl font-semibold text-white">{price} Test-π</p>
        </div>
        <Button
          onClick={onClickBuy}
          disabled={disabled}
          className="w-full sm:w-auto rounded-full px-5 py-3 text-sm"
        >
          Order
        </Button>
      </div>
    </div>
  </article>
);

export default ProductCard;
