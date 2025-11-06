import { Galleria } from 'primereact/galleria';
import  { useState, useEffect, useRef } from 'react';
import { Skeleton } from 'primereact/skeleton';
import { PhotoService } from '../service/PhotoService';
import { NavLink } from 'react-router-dom';


const HomePage = () => {
    const [images, setImages] = useState(null);
    const responsiveOptions = [
        {
            breakpoint: '991px',
            numVisible: 3
        },
        {
            breakpoint: '767px',
            numVisible: 3
        },
        {
            breakpoint: '575px',
            numVisible: 3
        }
    ];

    useEffect(() => {
        PhotoService.getImages().then(data => setImages(data));
    }, []);

    const itemTemplate = (item) => {
        return <img  src={item.itemImageSrc} alt={item.alt} style={{width:"70vw",height:"70vh",marginTop:"5vh" }} />;
    }

    // const thumbnailTemplate = (item) => {
    //     return <img src={item.thumbnailImageSrc} alt={item.alt} style={{ display: 'block' }} />;
    // }

  return (
    <>
        <div  style={{display:"flex",justifyContent:"center"}}className="card">
            <Galleria value={images} responsiveOptions={responsiveOptions} numVisible={4} style={{ maxWidth: '100%'}} 
                item={itemTemplate}  circular autoPlay transitionInterval={2000} />
        </div>
    <div style={{marginBottom:"5%"}}>
    <div style={{display:"flex",flexWrap:'wrap',justifyContent:"center",alignItems:"center",flexDirection:"row",gap:"30px",marginTop:"30px"}}>
<NavLink to={"product/sofa"}><Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/1.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>    
</img></Skeleton></NavLink>
<NavLink to={"product/mirror"}> <Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/4.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>
</img></Skeleton></NavLink>
<NavLink to={"product/pot"}> <Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/2.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>
</img></Skeleton></NavLink>
</div>
    <div style={{display:"flex",flexWrap:'wrap',justifyContent:"center",alignItems:"center",flexDirection:"row",gap:"30px",marginTop:"30px",fontSize:"15px"}}>
    <NavLink to={"product/console"}> <Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/3.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>
</img></Skeleton></NavLink>
<NavLink to={"product/dresser"}> <Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/5.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>
</img></Skeleton></NavLink>
<NavLink to={"product/picture"}>  <Skeleton shape="circle" size="20em"><img src='http://localhost:3000/imgCategory/6.png'  style={{objectFit:"cover",width:"100%",height:"100%"}}>
</img></Skeleton></NavLink>
       </div>

  </div>
  </>
  )
}

export default HomePage