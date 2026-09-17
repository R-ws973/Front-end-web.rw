function ProductList() {
    const products = [
        "무선 이어폰",
        "스마트 워치",
        "게이밍 키보드"
    ];

    return (
        <section id="products">
            <h2>🛍️ 인기 상품</h2>
            <ul>
                {products.map((product, index) =>
                    ( <li key={index}>{product}</li>)
                )}
            </ul>
        </section>
    );
}
export default ProductList;