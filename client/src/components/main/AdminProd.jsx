
import React, { useState, useEffect, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
// import { ProductService } from './service/ProductService';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { FileUpload } from 'primereact/fileupload';
import { Rating } from 'primereact/rating';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { RadioButton } from 'primereact/radiobutton';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import Axios from 'axios';

export default function ProductsDemo() {
    let emptyProduct = {
        _id: null,
        nameProduct: '',
        imageProduct: null,
        detailsProduct: '',
        categoryProduct: null,
        costProduct: 0,
        existProduct: 'INSTOCK'
    };
    const token = localStorage.getItem("token")
    const [products, setProducts] = useState(null);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);

    const fetchdata = async () => {
        try {
            const { data } = await Axios.get("http://localhost:5000/api/product", { headers: { "Authorization": `Bearer ${token}` } })
            setProducts(data)
        }
        catch (err) {
            console.log("error in getting the data", err);
        }


    }
    useEffect(() => {
        fetchdata()
    }, []);




////////////////////////
////////////////////////
    const formatCurrency = (value) => {
    if (typeof value === 'number') {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }
    return '$0.00';
};
////////////////////////
////////////////////////
    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false);
    };

    const hideDeleteProductsDialog = () => {
        setDeleteProductsDialog(false);
    };

    const saveProduct = async () => {
        setSubmitted(true);

        if (product.nameProduct.trim()) {
            let _products = [...products];
            let _product = { ...product };

            if (product._id) {
                const index = findIndexById(product._id);
                try {
                    const { data } = await Axios.put("http://localhost:5000/api/product", _product, { headers: { "Authorization": `Bearer ${token}` } })
                    _products[index] = data;
                    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 })
                     fetchdata();
                    setProductDialog(false);
                    setProduct(emptyProduct);

                }
                catch (err) {
                    console.log("error with update the product", err);
                }




            } else {
                try {
                    const { data } = await Axios.post("http://localhost:5000/api/product", _product, { headers: { "Authorization": `Bearer ${token}` } })
                    _products.push(data);
                    
                    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
                     fetchdata();
                    setProductDialog(false);
                    setProduct(emptyProduct);
                }
                catch (err) {
                    console.log("error with add the product", err);
                }

            }


            setProducts(_products);
            setProductDialog(false);
            setProduct(emptyProduct);
        }
    };

    const editProduct = (product) => {
        setProduct({ ...product });
        setProductDialog(true);
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };

    const deleteProduct = async () => {
        let _products = products.filter((val) => val._id !== product._id);

        setProducts(_products);
        setDeleteProductDialog(false);
        setProduct(emptyProduct);
        try {
            const { data } = await Axios.delete(`http://localhost:5000/api/product/${product._id}`, { headers: { "Authorization": `Bearer ${token}` } })

            toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
        }
        catch (err) {
            console.log("error with delete the product", err);
        }

    };

    const findIndexById = (_id) => {
        let index = -1;

        for (let i = 0; i < products.length; i++) {
            if (products[i]._id === _id) {
                index = i;
                break;
            }
        }

        return index;
    };

    // const createId = () => {
    //     let id = '';
    //     let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    //     for (let i = 0; i < 5; i++) {
    //         id += chars.charAt(Math.floor(Math.random() * chars.length));
    //     }

    //     return id;
    // };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };

    const deleteSelectedProducts = async () => {
        let _products = products.filter((val) => !selectedProducts.includes(val));


        for (let product of selectedProducts) {
            try {
                const { data } = await Axios.delete(`http://localhost:5000/api/product/${product._id}`, { headers: { "Authorization": `Bearer ${token}` } })

            }
            catch (err) {
                console.log("error with delete the products ", err);
            }

        }
        setProducts(_products);
        setDeleteProductsDialog(false);
        setSelectedProducts(null);

        toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
    };

    const onCategoryChange = (e) => {
        let _product = { ...product };

        _product['categoryProduct'] = e.value;
        setProduct(_product);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
                <Button label="Delete" icon="pi pi-trash" severity="danger" onClick={confirmDeleteSelected} disabled={!selectedProducts || !selectedProducts.length} />
            </div>
        );
    };

    const rightToolbarTemplate = () => {
        return <Button label="Export" icon="pi pi-upload" className="p-button-help" onClick={exportCSV} />;
    };

    const imageBodyTemplate = (rowData) => {
        if(!rowData || !rowData.imageProduct)
        {
            return <div>No image</div>
        }
        return <img src={`http://localhost:3000/${rowData.imageProduct}`} alt={rowData.imageProduct} className="shadow-2 border-round" style={{ width: '64px' }} />;
    };
    





    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.costProduct);
    };

    // const ratingBodyTemplate = (rowData) => {
    //     return <Rating value={rowData.rating} readOnly cancel={false} />;
    // };

    const statusBodyTemplate = (rowData) => {
        return <Tag value={rowData.existProduct} severity={getSeverity(rowData)}></Tag>;
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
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

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Manage Products</h4>
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );
    const deleteProductsDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductsDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteSelectedProducts} />
        </React.Fragment>
    );

    return (
        <div>
            <Toast ref={toast} />
            <div className="card">
                <Toolbar className="mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

                <DataTable ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                    dataKey="_id" paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>
                    <Column selectionMode="multiple" exportable={false}></Column>
                    <Column field="_id" header="Code" sortable style={{ minWidth: '12rem' }}></Column>
                    <Column field="nameProduct" header="Name" sortable style={{ minWidth: '16rem' }}></Column>
                    <Column field="imageProduct" header="Image" body={imageBodyTemplate}></Column>
                    <Column field="costProduct" header="Price" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                    <Column field="categoryProduct" header="Category" sortable style={{ minWidth: '10rem' }}></Column>
                    {/* <Column field="rating" header="Reviews" body={ratingBodyTemplate} sortable style={{ minWidth: '12rem' }}></Column> */}
                    <Column field="existProduct" header="Status" body={statusBodyTemplate} sortable style={{ minWidth: '12rem' }}></Column>
                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                </DataTable>
            </div>

            <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                {product.imageProduct && <img  style={{width:"20%"}}src={`http://localhost:3000/${product.imageProduct}`} alt={product.imageProduct} className="product-image block m-auto pb-3" />}
                <div className="field">
                    <label htmlFor="name" className="font-bold">
                        Name
                    </label>
                    <InputText id="nameProduct" value={product.nameProduct} onChange={(e) => onInputChange(e, 'nameProduct')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.nameProduct })} />
                    {submitted && !product.nameProduct && <small className="p-error">Name is required.</small>}
                </div>
                <div className="field">
                    <label htmlFor="detailsProduct" className="font-bold">
                        Description
                    </label>
                    <InputTextarea id="detailsProduct" value={product.detailsProduct} onChange={(e) => onInputChange(e, 'detailsProduct')} required rows={3} cols={20} />
                </div>
                <div className="field">
                    <label htmlFor="imageProduct" className="font-bold">
                        picture
                    </label>
                    <InputText id="imageProduct" value={product.imageProduct} onChange={(e) => onInputChange(e, 'imageProduct')} required className={classNames({ 'p-invalid': submitted && !product.imageProduct })} />
                    {/* {submitted && !product.img && <small className="p-error">picture is required.</small>} */}
                </div>
                <div className="field">
                    <label htmlFor="exist" className="font-bold">
                        exist?
                    </label>
                    <InputText id="existProduct" value={product.existProduct} onChange={(e) => onInputChange(e, 'existProduct')} required className={classNames({ 'p-invalid': submitted && !product.existProduct })} />

                </div>
                <div className="field">
                    <label className="mb-3 font-bold">Category</label>
                    <div className="formgrid grid">
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category1" name="categoryProduct" value="mirror" onChange={onCategoryChange} checked={product.categoryProduct === 'mirror'} />
                            <label htmlFor="category1">mirror</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category2" name="categoryProduct" value="console" onChange={onCategoryChange} checked={product.categoryProduct === 'console'} />
                            <label htmlFor="category2">console</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="categoryProduct" value="dresser" onChange={onCategoryChange} checked={product.categoryProduct === 'dresser'} />
                            <label htmlFor="category3">dresser</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="categoryProduct" value="picture" onChange={onCategoryChange} checked={product.categoryProduct === 'picture'} />
                            <label htmlFor="category4">picture</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="categoryProduct" value="pot" onChange={onCategoryChange} checked={product.categoryProduct === 'pot'} />
                            <label htmlFor="category4">pot</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="categoryProduct" value="sofa" onChange={onCategoryChange} checked={product.categoryProduct === 'sofa'} />
                            <label htmlFor="category4">sofa</label>
                        </div>
                    </div>
                </div>

                <div className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">
                            Price
                        </label>
                        <InputNumber id="costProduct" value={product.costProduct} onValueChange={(e) => onInputNumberChange(e, 'costProduct')} mode="currency" currency="USD" locale="en-US" />
                    </div>


                    {/* <div className="field col">
                        <label htmlFor="quantity" className="font-bold">
                            Quantity
                        </label>
                        <InputNumber id="quantity" value={product.quantity} onValueChange={(e) => onInputNumberChange(e, 'quantity')} />
                    </div> */}
                </div>
            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && (
                        <span>
                            Are you sure you want to delete <b>{product.nameProduct}</b>?
                        </span>
                    )}
                </div>
            </Dialog>

            <Dialog visible={deleteProductsDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductsDialogFooter} onHide={hideDeleteProductsDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && <span>Are you sure you want to delete the selected products?</span>}
                </div>
            </Dialog>
        </div>
    );
}
