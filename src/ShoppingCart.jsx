import {useState, useMemo, useCallback} from 'react';
import ProductList from './ProductList';
import './App.css'
function ShoppingCart(){
    const [search, setSearch] = useState('');
    const [cart, setCart] = useState([]);

    const Products = [
        {id: 1, name:"Laptop", price:50000},
        {id: 2, name:"Mobile", price: 25000},
        {id: 3, name:"Keyboard", price: 1500},
        {id: 4, name: "Mouse", price: 700},
        {id: 5, name:"Monitor", price: 12000},
        {id: 6, name:"Headphone", price:3000}
    ]

    const filteredProducts = useMemo(() => {
        return Products.filter((product)=>
            product.name.toLowerCase().includes(search.toLowerCase()))
    },[search])

    const addToCart = useCallback((product)=>{
        setCart((prevcart) => [...prevcart,product])
    },[])
    return(
        <div className = "container">
            <h1>Shopping Cart</h1>
            <h2>Cart Items: {cart.length}</h2>
            <input type="text" placeholder="Search Product" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <ProductList products={filteredProducts} addToCart={addToCart}/>
        </div>
    )
}

export default ShoppingCart;