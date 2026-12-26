const FREE_DELIVERY_LIMIT = 1000;

function DeliveryProgress({ total }) {
    const remaining = FREE_DELIVERY_LIMIT - total;
    const percent = Math.min((total / FREE_DELIVERY_LIMIT) * 100, 100);

    return (
        <div className="delivery-progress">
            <p>
                {remaining > 0
                    ? `Add ₺${remaining} more for free delivery`
                    : "You got free delivery! 🎉"}
            </p>

            <div className="delivery-bar">
                <div className="delivery-bar-fill" style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}

export default DeliveryProgress;