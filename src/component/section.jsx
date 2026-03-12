import { useEffect, useState } from "react";
import Sectioncard from "./sectioncard";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


export default function Section() {
  const [chocolates, setChocolates] = useState([]);
  const [coldDrinks, setColdDrinks] = useState([]);
  const [filledbars, setFilledbars] = useState([]);
  const [cowmilk, setCowmilk] = useState([]);
  const [tetramilk, setTetramilk] = useState([]);
   const [croissant, setCroissant] = useState([]);
    const [chocolatepack , setChocolatepack] = useState([]);



  async function fetchProducts() {
   const response = await fetch(
`https://api.apify.com/v2/datasets/ccEN0xZVY5zddl8Bf/items?token=${import.meta.env.VITE_APIFY_TOKEN}`
);
    const data = await response.json();

   const waterchocolates=[];
   const coldDrinks=[];
  const filledbars=[];
  const cowmilk=[]
  const tetramilk=[]
  const croissant=[]
  const chocolatepack=[]


   for(let product of data){
    if(product.category === "Wafer Chocolates"){
      waterchocolates.push(product)
    }
   }


   for(let product of data){
    if(product.category === "Cold Drink Bottles"){
      coldDrinks.push(product)
    }
   }


    for(let product of data){
    if(product.category === "Filled Bars"){
     filledbars .push(product)
    }
   }


    for(let product of data){
    if(product.category === "Fresh Milk"){
     cowmilk.push(product)
    }
   }


    for(let product of data){
    if(product.category === "Hookah Accessories"){
     tetramilk.push(product)
    }
   }


    for(let product of data){
    if(product.category === "Chocolate Packs"){
      croissant.push(product)
    }
   }


    for(let product of data){
    if(product.category === "Shaped Chocolates"){
      chocolatepack.push(product)
    }
   }

   

  setChocolates(waterchocolates)
  setColdDrinks(coldDrinks)
  setFilledbars(filledbars)
  setCowmilk(cowmilk)
  setTetramilk(tetramilk)
   setCroissant( croissant)
  setChocolatepack(chocolatepack)

  }
 useEffect(()=>{
      fetchProducts()
 },
 []
)
  const settings = {
    dots: false,
    infinite: false,
    speed: 400,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 5 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } }, // ✅ mobile = 2
    ],
  };
  return (
    <div>
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold"> Cold Drinks & Juices</h1>
     
       <Slider {...settings}>
  {coldDrinks.map((data) => (
    <div key={data.id} className="px-2">
      <Sectioncard data={data} />
    </div>
  ))}
</Slider>

  
      </div>


    <div className="max-w-7xl mx-auto">
     <h1 className="text-3xl font-bold"> Chocolate Bars </h1>
     
        <Slider {...settings}>
        {
          chocolates.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>

 
      <div className="max-w-7xl mx-auto ">
     <h1 className="text-3xl font-bold"> Wafer Chocolates </h1>
     
        <Slider {...settings}>
        {
          filledbars.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>


       <div className="max-w-7xl mx-auto ">
     <h1 className="text-3xl font-bold"> Dairy, Bread & Eggs </h1>
     
        <Slider {...settings}>
        {
          cowmilk.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>


 <div className="max-w-7xl mx-auto">
     <h1 className="text-3xl font-bold"> Filled Bars </h1>
     
        <Slider {...settings}>
        {
          tetramilk.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>


        <div className="max-w-7xl mx-auto  ">
     <h1 className="text-3xl font-bold"> Chocolate Gift Pack </h1>
     
        <Slider {...settings}>
        {
          croissant.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>


       <div className="max-w-7xl mx-auto overflow-hidden">
      <h1 className="text-3xl font-bold"> Kinder Joy </h1>
     
        <Slider {...settings}>
        {
          chocolatepack.map(
            (data) => {
              return <Sectioncard key={data.id} data={data}/>
            }
          )
        }
        </Slider>
  
      </div>  

      </div>

    
    ) 

}






