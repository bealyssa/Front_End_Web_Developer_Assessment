import { useEffect, useMemo, useState } from "react";
import "../styles/ProductPage.css";
import productData from "../data/product.json";

function parseBusinessDays(value) {
  if (!value) return 0;
  const match = String(value).match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function addBusinessDays(date, businessDaysToAdd) {
  const result = new Date(date);
  let remaining = Math.max(0, Number(businessDaysToAdd) || 0);

  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    const dayOfWeek = result.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    if (!isWeekend) remaining -= 1;
  }

  return result;
}

export default function ProductPage() {
  const { id, name, basePrice, description, colors, sizes, delivery } =
    productData;

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [shareUrl, setShareUrl] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") setShareUrl(window.location.href);
  }, []);

  const facebookHref = useMemo(
    () =>
      shareUrl
        ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          shareUrl
        )}`
        : "#",
    [shareUrl]
  );

  const xHref = useMemo(
    () =>
      shareUrl
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          shareUrl
        )}`
        : "#",
    [shareUrl]
  );

  const handleAddToCart = () => {
    const newItem = {
      id,
      name,
      color: selectedColor.name,
      size: selectedSize,
      quantity,
      price: basePrice,
      total: quantity * basePrice,
    };
    setCartItems((prev) => [...prev, newItem]);
    setQuantity(1);

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const handleDecrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));
  const handleIncrease = () => setQuantity((q) => q + 1);

  // Provided variable they can reuse when building their Cart Summary
  const cartTotal = cartItems.reduce((sum, item) => sum + item.total, 0);

  const estimatedDelivery = useMemo(() => {
    const processingDays = parseBusinessDays(delivery.processing);
    const productionDays = parseBusinessDays(delivery.production);
    const transitDays = parseBusinessDays(delivery.transit);
    const totalBusinessDays = processingDays + productionDays + transitDays;

    const today = new Date();
    const date = addBusinessDays(today, totalBusinessDays);
    const month = date.toLocaleString("en-US", { month: "long" });
    const day = String(date.getDate());

    return { month, day };
  }, [delivery.processing, delivery.production, delivery.transit]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const shareBar = document.querySelector(".share-bar");
      if (shareBar && !shareBar.contains(e.target)) setExpanded(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <main className="product-page">
      <div className="product-wrapper">
        <div className="breadcrumbs">
          <ul>
            <li>
              <a href="/geigerstore">Home</a> &gt; <span>{name}</span>
            </li>
          </ul>
        </div>

        <header className="product-header">
          <div className="share-bar">
            <i
              className="material-symbols-outlined filled share-icon"
              title="Share"
              onClick={() => setExpanded((prev) => !prev)}
            >
              share
            </i>

            <div className={`flyout ${expanded ? "expanded" : ""}`}>
              <button
                className="material-symbols-outlined link-icon"
                title="Copy Link"
                onClick={() => navigator.clipboard.writeText(shareUrl)}
              >
                link
              </button>

              <a
                href={facebookHref}
                target="_blank"
                rel="noreferrer"
                title="Share on Facebook"
                className="social"
              >
                <div className="social-container">
                  <svg
                    role="img"
                    aria-label="facebook"
                    className="social-svg"
                    viewBox="0 0 64 64"
                  >
                    <g className="social-svg-icon">
                      <path d="M0,0H64V64H0ZM0,0v64h64V0H0z M39.6,22l-2.8,0c-2.2,0-2.6,1.1-2.6,2.6V28h5.3l-0.7,5.3h-4.6V47h-5.5V33.3H24V28h4.6V24 c0-4.6,2.8-7,6.9-7c2,0,3.6,0.1,4.1,0.2V22z" />
                    </g>
                    <g className="social-svg-mask facebook">
                      <path d="M0,0v64h64V0H0z M39.6,22l-2.8,0c-2.2,0-2.6,1.1-2.6,2.6V28h5.3l-0.7,5.3h-4.6V47h-5.5V33.3H24V28h4.6V24 c0-4.6,2.8-7,6.9-7c2,0,3.6,0.1,4.1,0.2V22z" />
                    </g>
                  </svg>
                </div>
              </a>

              <a
                href={xHref}
                target="_blank"
                rel="noreferrer"
                title="Share on X"
                className="social"
              >
                <div className="social-container">
                  <svg
                    role="img"
                    aria-label="x"
                    className="social-svg"
                    viewBox="0 0 64 64"
                  >
                    <g className="social-svg-icon">
                      <path d="M0,0H64V64H0ZM16,17.5l10.1,0L33.1,26.8L41.2,17.5l4.9,0L35.4,29.8L48,46.5L38.1,46.5L30.4,36.4L21.5,46.5L16.6,46.5L28.1,33.4L16,17.5z" />
                    </g>
                    <g className="social-svg-mask x">
                      <path d="M0,0v64h64V0H0z M16,17.5l10.1,0L33.1,26.8L41.2,17.5l4.9,0L35.4,29.8L48,46.5L38.1,46.5L30.4,36.4L21.5,46.5L16.6,46.5L28.1,33.4L16,17.5z" />
                    </g>
                  </svg>
                </div>
              </a>
            </div>
          </div>

          <i
            className="material-symbols-outlined favorite-icon"
            title="Favorite"
          >
            favorite_border
          </i>
        </header>

        <div className="product-title-block">
          <h2 id="itemTitle">{name}</h2>
          <span className="sku">{id}</span>
        </div>

        <section className="product-container">
          <div className="product-images">
            <img
              src={selectedColor.image}
              alt={`${name} in ${selectedColor.name}`}
              className="main-image"
            />
          </div>

          <div className="product-details">
            <p className="price">${basePrice.toFixed(2)}</p>
            <p className="desc">{description}</p>

            <div className="color-section">
              <label>COLOR:</label>
              <div className="color-options">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    style={{ backgroundColor: color.hex }}
                    className={`color-swatch ${selectedColor.name === color.name ? "selected" : ""
                      }`}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>

            <div className="size-section">
              <label>SIZE:</label>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? "selected" : ""
                      }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-section">
              <label htmlFor="quantity">QUANTITY:</label>
              <div className="quantity-wrapper">
                <input
                  id="quantity"
                  type="text"
                  min="1"
                  value={quantity}
                  readOnly
                  className="qty-input"
                />
                <div className="controls">
                  <i
                    className="material-symbols-outlined"
                    onClick={handleDecrease}
                    role="button"
                    tabIndex={0}
                  >
                    remove_circle_outline
                  </i>
                  <i
                    className="material-symbols-outlined"
                    onClick={handleIncrease}
                    role="button"
                    tabIndex={0}
                  >
                    add_circle_outline
                  </i>
                </div>
              </div>
            </div>

            <button className="add-to-cart" onClick={handleAddToCart}>
              Add To Cart
            </button>

            <div className="notice-box warning">
              <header>
                <i className="material-symbols-outlined filled warning-icon">
                  warning
                </i>
                <h3 className="warning-text">PLEASE NOTE</h3>
              </header>
              <p className="onDemandMsg">
                <span>
                  This item is produced on-demand and takes longer to ship.
                  Please refer to the "Estimated Delivery" section below.
                </span>
                <span>
                  Please review the sizing chart before ordering as on-demand
                  items may not be returned unless defective. See our FAQ's page
                  for more information.
                </span>
              </p>
            </div>

            <div className="notice-box delivery formatted">
              <header>
                <i className="material-symbols-outlined filled delivery-icon">
                  local_shipping
                </i>
                <h3 className="delivery-text">ESTIMATED DELIVERY</h3>
              </header>
              <section className="delivery">
                <div>
                  <label>Processing:</label>
                  <p>{delivery.processing}</p>
                </div>
                <div>
                  <label>Production:</label>
                  <p>{delivery.production}</p>
                </div>
                <div>
                  <label>Transit:</label>
                  <p>{delivery.transit}</p>
                </div>
              </section>

              <section className="calendar">
                <i className="material-symbols-outlined filled calendar-icon">
                  calendar_month
                </i>
                <div>
                  <h4>{estimatedDelivery.month}</h4>
                  <h1>{estimatedDelivery.day}</h1>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>

      {cartItems.length > 0 && (
        <section className="cart-summary" aria-label="Cart Summary">
          <header className="cart-summary__header">
            <h2 className="cart-summary__title">Cart Summary</h2>
            {justAdded && (
              <span className="cart-summary__added">Added to cart</span>
            )}
          </header>

          <div className="cart-summary__items">
            {cartItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="cart-summary__item"
              >
                <div className="cart-summary__item-main">
                  <div className="cart-summary__name">{item.name}</div>
                  <div className="cart-summary__meta">
                    Color: <span>{item.color}</span> · Size:{" "}
                    <span>{item.size}</span> · Qty: <span>{item.quantity}</span>
                  </div>
                </div>
                <div className="cart-summary__price">
                  ${item.total.toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <footer className="cart-summary__footer">
            <span className="cart-summary__total-label">Grand Total</span>
            <span className="cart-summary__total">${cartTotal.toFixed(2)}</span>
          </footer>
        </section>
      )}
    </main>
  );
}
