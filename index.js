const warpper = document.querySelector(".sliderwarpper")
const menuitems = document.querySelectorAll(".menuItem  ")

const products = [
    {
        id:1,
        title:"iphone",
        price:"160000",
        color:[{
            code:"orange",
            img:"./images/iphone.png",
        },
        {
            code:"darkblue",
            img:"./images/iphoneblue.png",
        },
        ],
    },
    {
      id:2,
      title:"samsung",
      price:"120000",
      color:[{
        code:"black",
        img:"./images/samsung.png",
      },
      {
        code:"silver",
        img:"./images/samsungsilver.png",
      },
      
    ],
    },
    {
      id:3,
      title:"oneplus",
      price:"110000",
      color:[{
        code:"blue",
        img:"./images/oneplus.png",
      },
      {
        code:"black",
        img:"./images/oneplusblack.png",
      },
    ],
    },
    {
      id:4,
      title:"nothing",
      price:"100000",
      color:[{
        code:"white",
        img:"./images/nothing.png",
      },
      {
        code:"black",
        img:"./images/nothingblack.png",
      },
    ],
    },
    {
      id:5,
      title:"redmi",
      price:"50000",
      color:[{
        code:"silver",
        img:"./images/redmi.png",
      },
      {
        code:"black",
        img:"./images/redmiblack.png", 
      },
    ],
    },
    
]



let choosenproduct = [0];

  const currentproductimg = document.querySelector(".productimg");                                     
  const currentproducttitle = document.querySelector(".productname") ;                                 
  const currentproductprice = document.querySelector(".productprice")   ;                               
  const currentproductcolor = document.querySelectorAll(".color")                                     
  const currentproductram = document.querySelectorAll(".ram")                                     







menuitems.forEach((item,index)=> {
    item.addEventListener("click", () => {

        //change the current slides
        warpper.style.transform = `translateX(${-100 * index }vw)`;

        //change the choosen product 

        choosenproduct = products[index]

//change texts of currentproduct
        currentproducttitle.textContent = choosenproduct.title
        currentproductprice.textContent = "₹"+choosenproduct.price
        currentproductimg.src=choosenproduct.color[0].img

        //assing new color

        currentproductcolor.forEach((colorElement,index)=>{
          colorElement.style.backgroundColor = choosenproduct.color[index].code;

        })
    });
});

currentproductcolor.forEach((colorElement,index)=>{
  colorElement.addEventListener("click",()=>{
    currentproductimg.src=choosenproduct.color[index].img
  })
})  

currentproductram.forEach((storage,index)=>{
  storage.addEventListener("click",()=>{

    currentproductram.forEach((storage)=>{
      storage.style.backgroundColor="white";
      storage.style.color="black";
    });
    storage.style.backgroundColor="black";
      storage.style.color="white";

  })
})

const productbutton = document.querySelector(".productbutton")
const payment = document.querySelector(".payment")
const close =document.querySelector(".close")

productbutton.addEventListener("click",()=>{
  payment.style.display="flex"
})

close.addEventListener("click",()=>{
  payment.style.display="none"
})

