import { useState } from "react";

function ProductCard({ product, onAddToCart, isFavorite, onToggleFavorite }) {
    const [isAdded, setIsAdded] = useState(false);

    function handleAddClick() {
        onAddToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1200);
    }

    return (
        <article className="product-card">
            <button
                className="favorite-button"
                type="button"
                aria-label={`Favorite ${product.name}`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(product.id)}
            >
                {isFavorite ? "♥" : "♡"}
            </button>
            <p>{product.category}</p>
            <h3>{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <p className="product-price">₺{product.price}</p>
            <button
                className={isAdded ? "add-to-cart-button added" : "add-to-cart-button"}
                type="button"
                onClick={handleAddClick}
            >
                {isAdded ? "Added ✓" : "Add to cart"}
            </button>
        </article>
    );
}

export default ProductCard;