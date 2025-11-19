import imgProductImage from "figma:asset/87347de720d70e9623f5d9b18dba076f0faee13c.png";

function AspectRatioLock() {
  return <div className="h-0 w-full" data-name="Aspect Ratio Lock - 30°" />;
}

function Component21FixedAspectRatioSpacer() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="2:1 Fixed Aspect Ratio Spacer">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*0.4999998211860657)+(var(--transform-inner-height)*0.8660250902175903)))] items-center justify-center relative shrink-0 w-full" style={{ "--transform-inner-width": "600", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[330deg] w-full">
          <AspectRatioLock />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="4:1">
      {[...Array(2).keys()].map((_, i) => (
        <Component21FixedAspectRatioSpacer key={i} />
      ))}
    </div>
  );
}

function FixedAspectRatioSpacerVariants() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Fixed Aspect Ratio Spacer (Variants)">
      {[...Array(5).keys()].map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  );
}

function ProductImage() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="product-image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgProductImage} />
      <FixedAspectRatioSpacerVariants />
    </div>
  );
}

export default function ProductImage1() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start relative size-full" data-name="product-image">
      <ProductImage />
    </div>
  );
}