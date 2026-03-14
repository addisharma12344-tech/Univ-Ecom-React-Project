import React, { useEffect, useState } from 'react'

import axios from "axios";
import { useLocation } from 'react-router-dom';
import Header from '../../../components/Header';

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

function Product() {
  const query = useQuery();
  const [products, setProducts] = useState(null);
  const [ProductId, setProductId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    images: null,
    departmentId: query.get("id"),
    description: "",
    qty: 10,
    price: 0,
  });
  const [formError, setFormError] = useState({
    name: "",
    images: "",
    description: "",
    qty: "",
    price: "",
  });
  function getProductsByDepartment() {
    axios
      .get("http://localhost:8080/product?departmentId=" + query.get("id"))
      .then((d) => {
        setProducts(d.data.prdData);
      })
      .catch((error) => {
        alert("Unable to access api");
      });
  }
  useEffect(() => {
    getProductsByDepartment();
  }, []);

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  function createProduct() {
    try {
      let formData = new FormData();
      for (let i = 0; i < form.images.length; i++) {
        formData.append("images", form.images[i], form.images[i].name);
      }
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("qty", form.qty);
      formData.append("departmentId", query.get("id"));
      axios
        .post("http://localhost:8080/product", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getProductsByDepartment();
          resetForm();
        });
    } catch (error) {
      alert("Unable to access api");
    }
  }
  function resetForm() {
    setForm({
      name: "",
      images: null,
      departmentId: query.get("id"),
      description: "",
      qty: 10,
      price: 0,
    });
  }
  function updateProduct() {
    try {

   let formData = new FormData();
      for (let i = 0; i < form.images.length; i++) {
        formData.append("images", form.images[i], form.images[i].name);
      }
      formData.append("id",ProductId);
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("qty", form.qty);
      formData.append("departmentId", query.get("id"));
      axios
        .put("http://localhost:8080/product", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getProductsByDepartment();
          resetForm();
        });
    } catch (error) {
      alert("Unable to access api");
    }
  }
  function resetForm() {
    setForm({
      name: "",
      images: null,
      departmentId: query.get("id"),
      description: "",
      qty: 10,
      price: 0,
    });
  }
  function deleteProduct(id) {
    try {
      axios
        .delete("http://localhost:8080/product", { data: { id: id } })
        .then((d) => {
          alert(d.data.message);
          getProductsByDepartment();
          resetForm();
        });
    } catch (error) {
      alert("Unable to access api");
    }
  }
  function onProductSubmit() {
    let errors = false;
    let error = { name: "", images: "", description: "", qty: "", price: "" };
    if (form.name.trim().length == 0) {
      errors = true;
      error = { ...error, name: "Product Name Empty" };
    }
    if (form.description.trim().length == 0) {
      errors = true;
      error = { ...error, description: "Product Description Empty" };
    }
    if (form.images == null) {
      errors = true;
      error = { ...error, images: "Please select image" };
    }
    if (form.price == 0 || form.price == "") {
      errors = true;
      error = { ...error, price: "Product price Empty" };
    }
    if (form.qty == 0 || form.qty == "") {
      errors = true;
      error = { ...error, qty: "Product qty emptt" };
    }
    if (errors) setFormError(error);
    else {
      setFormError(error);
      ProductId ? updateProduct() : createProduct();
    }
  }
  function renderProducts(){
return products?.map((item)=>{
return(
  <tr>
    <td>
      <img src={'http://localhost:8080/'+item.images[0]} height="170px" width="170px"/>
    </td>
    <td>{item.name}</td>
    <td>{item.description}</td>
    <td>{item.price}</td>
    <td>{item.qty}</td>
    <td>
      <button className='btn btn-info' onClick={()=>{
        setProductId(item._id);
        setForm({...form,name:item.name,description:item.description,price:item.price,qty:item.qty});
      }}>Edit</button>
    </td>
    <td>
      <button className='btn btn-danger' onClick={()=>{deleteProduct(item._id)}}>Delete</button>
    </td>
  </tr>
)
})
  }
  return (
    <>
      <Header />
      <div className="row p-2 m-2 border">
        <div class="card col-5 text-center mx-auto">
          <div class="card-header bg-info text-white">
            {ProductId ? "Edit Product" : "New Product"}
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4">Department Name</label>
              <div className="col-8">
                <input
                  type="text"
                  disabled
                  className="form-control"
                  name="name"
                  value={query.get("name")}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Name</label>
              <div className="col-8">
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={changeHandler}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Description</label>
              <div className="col-8">
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={form.description}
                  onChange={changeHandler}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Price</label>
              <div className="col-8">
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={form.price}
                  onChange={changeHandler}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Qty</label>
              <div className="col-8">
                <input
                  type="number"
                  className="form-control"
                  name="qty"
                  value={form.qty}
                  onChange={changeHandler}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4">Product Image</label>
              <div className="col-8">
                <input
                  type="file"
                  className="form-control"
                  name="image"
                  onChange={(e) => {
                    let files = e.target.files;
                    setForm({ ...form, images: files });
                  }}
                  multiple
                />
              </div>
            </div>
          </div>
          <div class="card-footer text-muted">
            <button
              className="btn btn-info"
              onClick={() => {
                onProductSubmit();
              }}
            >
              {ProductId ? "Update" : "Save"}
            </button>
          </div>
        </div>
      </div>
      <div className="border row p-2 m-2">
        <table className="table table-border table-striped table-active">
          <thead>
            <tr>
              <th>Product Image</th>
              <th>Product Name</th>
              <th>Product Description</th>
              <th>Product Price</th>
              <th>Product Qty</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>{renderProducts()}</tbody>
        </table>
      </div>
    </>
  );
}

export default Product;