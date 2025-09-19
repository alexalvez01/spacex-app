import Header from '../templates/Header';
import Home from '../pages/Home';
import Launch from '../pages/Launch';
import Error404 from '../pages/Error404';


const routes = {
  '/': Home,
  '/:id': Launch,
};

const parseRequest = () => {
  const hash = location.hash.slice(1).toLowerCase() || '/';
  return hash;
};

const router = async () => {
  const header = document.getElementById('header');
  const content = document.getElementById('content');

  header.innerHTML = await Header();

  const request = parseRequest();


  if (routes[request]) {
    content.innerHTML = await routes[request]();
    return;
  }

  
  if (/^\/[\w\d]+$/.test(request)) { 
  content.innerHTML = await routes['/:id']();
  return;
  }

  
  content.innerHTML = await Error404();
};

export default router;