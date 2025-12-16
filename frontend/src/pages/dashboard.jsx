function Dashboard (){
    return<>
    <div className=" w-56 pl-6 ">
        <div className="bg-blue-500 p-5 text-xl text-black ">        
        <div>
            <i></i>
        </div>
        <div>
            <h1 className="font-semibold text-2xl text-white">Digital Family</h1>
            <p className="text-white">System</p>
            <p className="">User</p>
            <hr />
        </div>
        </div>
        {/*  */}
        <div className="bg-blue-950 text-white h-96">
          <i className="fa-solid fa-gear"></i>  <p>Setting</p>
         <i className="fa-solid fa-question"></i>   <p>Help&Support</p>
            <i className="fa-solid fa-circle-info"></i><p>About</p>
            <hr />
          <i className="fa-solid fa-arrow-left"></i>
<p>Logout</p>
        </div>
        
    </div>
    </>
}
export default Dashboard;