
import ROUTES from './Route';
import {BrowserRouter, Route, Routes} from 'react-router-dom';


function Navigation() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="" element={ROUTES.home.component}/>
        <Route path={ROUTES.about.name} element={ROUTES.about.component}/>
        <Route path={ROUTES.contact.name} element={ROUTES.contact.component}/>
        <Route path={ROUTES.support.name} element={ROUTES.support.component}/>
        <Route path={ROUTES.home.name} element={ROUTES.home.component}/>
        <Route path={ROUTES.register.name} element={ROUTES.register.component}/>
        <Route path={ROUTES.login.name} element={ROUTES.login.component}/>
        <Route path={ROUTES.universityAdmin.name} element={ROUTES.universityAdmin.component}/>
        <Route path={ROUTES.departmentAdmin.name} element={ROUTES.departmentAdmin.component}/>
        <Route path={ROUTES.productAdmin.name} element={ROUTES.productAdmin.component}/>
        <Route path={ROUTES.departmentUser.name} element={ROUTES.departmentUser.component}/>
          <Route path={ROUTES.productUser.name} element={ROUTES.productUser.component}/>
            <Route path={ROUTES.productDetail.name} element={ROUTES.productDetail.component}/>
            <Route path={ROUTES.checkout.name} element={ROUTES.checkout.component}/>
             <Route path={ROUTES.cartUser.name} element={ROUTES.cartUser.component}/>
             <Route path={ROUTES.editProfile.name} element={ROUTES.editProfile.component}/>
             <Route path={ROUTES.changePassword.name} element={ROUTES.changePassword.component}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Navigation;