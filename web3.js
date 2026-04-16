let img=document.getElementById('img');


console.log(img.alt);
console.log(img.src);
console.log(img.src)

console.log(img.id);

img.src='./img/img1.webp';

img.className='image';
img.title='test';

console.log(img.title);


console.log(img.hasAttributes());//true

console.log(img.hasAttribute('title'));//true
console.log(img.hasAttribute('titleee'));//false


console.log(img.attributes[0])//id="img"
console.log(img.attributes)
//NamedNodeMap {0: id, 1: src, 2: alt, 3: class, 4: title, id: id, src: src, alt: alt, class: class, title: title, …}

img.setAttribute('alt','hmido')
console.log(img.alt)//hmido

z=img.getAttribute("alt");
console.log(z);//hmido

img.removeAttribute('title');

console.log(img.hasAttribute('title'))//false

