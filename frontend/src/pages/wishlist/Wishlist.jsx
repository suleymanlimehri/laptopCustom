import { useWishlist } from "../../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { Empty } from "antd";
import { toast } from "react-hot-toast";
import { DeleteOutlined } from "@ant-design/icons";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/languageContext";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isLightMode = theme === "light";

  const { language, languageData } = useLanguage();
  const t = languageData[language].wishlistPage;
  // Məhsulları səbətə əlavə edən əsas funksiya


const addProductsToCart = (products) => {
  const availableProducts = products.filter(
    product => Number(product.stock) > 0
  );

  if (availableProducts.length === 0) {
    toast.error("Məhsullar stokda yoxdur!");
    return;
  }

  const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  const updatedCart = [...storedCart];

  let addedCount = 0;
  let alreadyExistsCount = 0;

  availableProducts.forEach(product => {
    const productId = String(product._id || product.productId);

    // Səbətdə eyni məhsulu ID əsasında axtar
    const existingIndex = updatedCart.findIndex(item => {
      const cartProductId = String(
        item.productId || item._id
      );

      return cartProductId === productId;
    });

    // Məhsul artıq səbətdə varsa, toxunma
    if (existingIndex !== -1) {
      alreadyExistsCount++;
      return;
    }

    // Standart seçimləri müəyyən et
    const extraPrices = product.extraPrices || {};

    const defaultOptions = Object.fromEntries(
      Object.entries(extraPrices)
        .map(([category, options]) => [
          category,
          Object.keys(options || {})[0]
        ])
        .filter(([, option]) => option !== undefined)
    );

    let finalPrice = Number(product.price) || 0;

    Object.entries(defaultOptions).forEach(([category, option]) => {
      finalPrice += Number(
        extraPrices[category]?.[option]
      ) || 0;
    });

    const displayOptions =
      Object.keys(defaultOptions).length > 0
        ? defaultOptions
        : product.specs || {};

    updatedCart.push({
      ...product,
      _id: product._id,
      productId: product._id,
      basePrice: Number(product.price) || 0,
      finalPrice,
      prices: [finalPrice],
      selectedOptions: defaultOptions,
      displayOptions,
      quantity: 1,
      isConfigured: false
    });

    addedCount++;
  });

  localStorage.setItem("cart", JSON.stringify(updatedCart));

  if (alreadyExistsCount > 0 && addedCount === 0) {
    toast.success("Bu məhsul artıq səbətdə mövcuddur!");
  } else if (alreadyExistsCount > 0) {
    toast.success(
      `${addedCount} məhsul əlavə edildi. ${alreadyExistsCount} məhsul artıq səbətdə idi.`
    );
  } else {
    toast.success("Məhsullar səbətə əlavə edildi!");
  }

  navigate("/cart");
};

const handleAddToCart = (product) => {
  addProductsToCart([product]);
};

const handleAddAllToCart = () => {
  addProductsToCart(wishlist);
};

  return (
    <div className={`wishlist-container ${isLightMode ? "light" : ""}`}>
      <h2 className={`wishlist-header ${isLightMode ? "light" : ""}`}>
        {t.title}
      </h2>

      {wishlist.length === 0 ? (
        <Empty description={t.empty} style={{ marginTop: 50 }} />
      ) : (
        <>
          <div className="wishlist-actions">
            <button
              type="button"
              className={`add-btn add-all-btn ${isLightMode ? "light" : ""}`}
              onClick={handleAddAllToCart}
            >
              🛒 Hamısını səbətə at
            </button>
          </div>

          <div className={`wishlist-table ${isLightMode ? "light" : ""}`}>
            <div
              className={`wishlist-row wishlist-table-header ${
                isLightMode ? "light" : ""
              }`}
            >
              <div className="wishlist-cell product-cell">
                {t.headers.product}
              </div>

              <div className="wishlist-cell price-cell">{t.headers.price}</div>

              <div className="wishlist-cell stock-cell">{t.headers.stock}</div>

              <div className="wishlist-cell add-cell">Əlavə et</div>

              <div className="wishlist-cell remove-cell">
                {t.headers.remove}
              </div>
            </div>

            {wishlist.map((product) => {
              const stockCount = Number(product?.stock) || 0;
              const inStock = stockCount > 0;

              return (
                <div
                  key={product._id}
                  className={`wishlist-row ${isLightMode ? "light" : ""}`}
                >
                  <div className="wishlist-cell product-cell">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="wishlist-product-img"
                      onClick={() => navigate(`/product/${product._id}`)}
                    />

                    <div className="wishlist-product-info">
                      <span
                        className={`wishlist-product-name ${
                          isLightMode ? "light" : ""
                        }`}
                      >
                        {product.name}
                      </span>

                      <span
                        className={`wishlist-product-desc ${
                          isLightMode ? "light" : ""
                        }`}
                      >
                        {product.description?.slice(0, 55) || "Awesome product"}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`wishlist-cell price-cell ${
                      isLightMode ? "light" : ""
                    }`}
                  >
                    <strong>${product.price}</strong>
                  </div>

                  <div
                    className={`wishlist-cell stock-cell ${
                      isLightMode ? "light" : ""
                    }`}
                  >
                    <span
                      className={`wishlist-stock-badge ${
                        inStock ? "in-stock" : "out-of-stock"
                      } ${isLightMode ? "light" : ""}`}
                    >
                      {inStock
                        ? `${t.inStock} (${stockCount})`
                        : `${t.outOfStock} (${stockCount})`}
                    </span>
                  </div>

                  <div className="wishlist-cell add-cell">
                    <button
                      type="button"
                      className={`add-btn ${isLightMode ? "light" : ""}`}
                      disabled={!inStock}
                      onClick={() => handleAddToCart(product)}
                    >
                      🛒 Səbətə at
                    </button>
                  </div>

                  <div className="wishlist-cell remove-cell">
                    <DeleteOutlined
                      className={`remove-icon ${isLightMode ? "light" : ""}`}
                      onClick={() => toggleWishlist(product)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
