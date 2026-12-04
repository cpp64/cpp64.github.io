/// HEAD

var meta_charset = document.createElement('meta');
meta_charset.charset = "UTF-8";
document.head.insertBefore(meta_charset, document.head.firstChild);

var meta_viewport = document.createElement('meta');
meta_viewport.name = "viewport";
meta_viewport.content = "width = device-width, initial-scale = 1.0";
document.head.insertBefore(meta_viewport, document.head.firstChild);

var link_style = document.createElement('link');
link_style.rel = "stylesheet";
link_style.type = "text/css";
link_style.href = "/style.css";
document.head.insertBefore(link_style, document.head.firstChild);

var link_icon = document.createElement('link');
link_icon.rel = "icon";
link_icon.type = "image/png";
link_icon.sizes = "192x192";
link_icon.href = "/icons/dove32w2.ico";
document.head.insertBefore(link_icon, document.head.firstChild);

/// BODY

// NAVIGATION

var img_home = document.createElement('img');
img_home.src = '/icons/home.svg';
img_home.alt = 'На главную'; // если не загрузится, показать текст
img_home.width = 64;
img_home.height = 64;

var link_home = document.createElement('a');
link_home.href = "/index.html";
link_home.className = 'home_button';

link_home.appendChild(img_home);

var div_navigation = document.createElement('div');
div_navigation.id = "navigation";
div_navigation.className  = "navigation";

div_navigation.appendChild(link_home);

document.body.appendChild(div_navigation);

document.getElementById('main').after(div_navigation);
