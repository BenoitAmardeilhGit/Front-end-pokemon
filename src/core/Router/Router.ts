import { initRouter } from "./Routes";

export class Router{

  constructor(){}

  initialize(){
    const links = document.querySelectorAll('a[data-url]');
    for(const link of links){
      link.addEventListener('click', (e) => {
        const path = link.getAttribute('data-url') as string;
        initRouter(path)
      })
    }
    initRouter(location.pathname)
  }
}