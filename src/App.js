import { Route,Routes} from 'react-router-dom';
import MoneyManager from "./components/MoneyManager"
import Product from './components/product' 
import Cart from './components/cart';
import './App.css';

function App() {
  return (
   <Routes>
    <Route path='/' element={ <MoneyManager /> } />
    <Route path= '/products' element={ <Product /> } />
    <Route path='/cart' element={ <Cart /> } />
   </Routes>
  );
}

export default App;
