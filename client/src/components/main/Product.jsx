
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import Axios from 'axios';
import { useParams } from 'react-router-dom';
import { useRef } from 'react';
import { Toast } from 'primereact/toast';
import { useSelector } from 'react-redux';
import SingleProd from './SingleProd';
import { Dialog } from 'primereact/dialog';



export default function BasicDemo() {
    <div style={{ backgroundColor: "bisque" }}></div>
    const [visible, setVisible] = useState(false);
    const [objDialog, setObjDialog] = useState({});


    const { categoryProduct } = useParams()
    const [products, setProducts] = useState([]);
    const [layout, setLayout] = useState('grid');

    const toast = useRef(null);

    const { isUserLoggedIn } = useSelector((state) => state.auth)

    const fetchdata = async () => {
        try {
            const { data } = await Axios.get("http://localhost:5000/api/product")

            if (categoryProduct === "all") {
                setProducts(data)

            }
            else {
                const filtered = data.filter((product) => {
                    if (product.categoryProduct === categoryProduct) {
                        return product
                    }
                })
                setProducts(filtered)

            }
        }



        catch (err) {
            console.log("error in get the product");
        }
    }





    useEffect(() => {
        fetchdata()
    }, [categoryProduct])

    if (!products || !products.length) {
        return <h1>still not have a product...</h1>
    }
    const getSeverity = (product) => {
        switch (product.existProduct) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };



    const showContrast = () => {
        toast.current.show({ severity: 'contrast', summary: 'Successful', detail:'Product Added to your shoppingCart', life: 3000  });
    };
    const token = localStorage.getItem("token")
    const addProduct = async (id) => {
        try {
            const { data } = await Axios.post(`http://localhost:5000/api/shoppingCart/${id}`, { newqty: 1 }, { headers: { "Authorization": `Bearer ${token}` } })
            showContrast();
        }
        catch (err) {
            console.log("error with add a product", err);
        }

    }
    const listItem = (product, index) => {
        return (
            <div className="col-12" key={product.id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img onClick={() => { setVisible(true); setObjDialog(product) }} style={{ height: "150px", borderRadius: "20px" }} className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:3000/${product.imageProduct}`} alt={product.nameProduct} />

                    <Dialog visible={visible && objDialog._id === product._id} style={{ width: '50vw' }} onHide={() => { if (!visible) return; setVisible(false); setObjDialog({}) }}>
                        <SingleProd id={objDialog._id} name={objDialog.nameProduct} image={objDialog.imageProduct} detail={objDialog.detailsProduct} cost={objDialog.costProduct} />
                    </Dialog>
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.nameProduct}</div>
                            {/* <Rating value={product.rating} readOnly cancel={false}></Rating> */}
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.categoryProduct}</span>
                                </span>
                                <Tag value={product.existProduct} severity={getSeverity(product)}></Tag>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold"><p>{product.costProduct}</p><p> ש"ח</p></span>

                            {isUserLoggedIn && <Button onClick={() => addProduct(product._id)} style={{ backgroundColor: "white", boxShadow: "none", color: "black", borderColor: "goldenrod", height: "3px" }} disabled={product.existProduct === 'OUTOFSTOCK'}>הוספה לסל</Button>}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const gridItem = (product) => {
        return (
            <div className="col-4 sm:col-6 lg:col-12 xl:col-3 p-2" key={product.id}>
                {/* <div className="p-4 border-1 surface-border surface-card border-round"> */}

                <div style={{ position: "absolute" }} className="flex flex-wrap align-items-center justify-content-between gap-2">
                    {/* <div  className="flex align-items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.categoryProduct}</span>
                        // </div> */}
                    <Tag style={{ position: "relative", top: "35px", left: "15px", transform: "rotate(-30deg)" }} value={product.existProduct} severity={getSeverity(product)}></Tag>
                </div>
                <div className="flex flex-column align-items-center gap-3 py-5">
                    <img onClick={() => { setVisible(true); setObjDialog(product) }} style={{ height: "240px" }} className="w-9 shadow-2 border-round" src={`http://localhost:3000/${product.imageProduct}`} alt={product.nameProduct} />
                    <Dialog visible={visible && objDialog._id === product._id} style={{ width: '50vw' }} onHide={() => { if (!visible) return; setVisible(false); setObjDialog({}) }}>
                        <SingleProd id={objDialog._id} name={objDialog.nameProduct} image={objDialog.imageProduct} detail={objDialog.detailsProduct} cost={objDialog.costProduct} />

                    </Dialog>

                    <div className="text-2xl font-bold">{product.nameProduct}</div>
                    {/* <Rating value={product.rating} readOnly cancel={false}></Rating> */}
                    <span className="text-2xl font-semibold">ש"ח{product.costProduct}</span>
                  { isUserLoggedIn && < Button onClick={() => addProduct(product._id)} style={{ backgroundColor: "white", boxShadow: "none", color: "black", borderColor: "goldenrod", height: "3px" }} disabled={product.existProduct === 'OUTOFSTOCK'}>הוספה לסל</Button>      }              </div>
                <div className="flex align-items-center justify-content-between">
                </div>
                {/* </div> */}
            </div>
        );
    };

    const itemTemplate = (product, layout, index) => {
        if (!product) {
            return;
        }

        if (layout === 'list') return listItem(product, index);
        else if (layout === 'grid') return gridItem(product);
    };

    const listTemplate = (products, layout) => {
        return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div style={{ backgroundColor: "white" }} className="flex justify-content-start">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );
    };

    return (
        <div className="card" style={{ display: "flex", justifyContent: "center" }} >
            <Toast ref={toast} />
            <DataView style={{ width: "70%" }} value={products} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>
    )
}