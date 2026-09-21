import {Outlet,Navigate} from 'react-router-dom'

const AdminRoute=()=>{
    const token=localStorage.getItem("token")
    const user=JSON.parse(localStorage.getItem("user"))

    if(!token){
        return <Navigate to="/login" replace/>
    }
    if(user?.role!=='admin'){
        return <Navigate to='/login' replace/>
    }
    return <Outlet/>
}

export default AdminRoute