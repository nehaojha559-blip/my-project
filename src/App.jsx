//import React from 'react'
//import {useState} from 'react'

//const subjects = [
  //{ name: 'Python', code: 'PYTH101', marks:  88,Attendance:95 },
  //{ name: 'React.js', code: 'REAC101', marks: 85,Attendance:95 },
  //{ name: 'Database Management', code: 'DBMS101', marks: 88,Attendance:95 },
  //{ name: 'Web Design', code: 'WEBD101', marks: 88,Attendance:95 },
  //{ name: 'Web Development ', code: 'WEBD102', marks: 88,Attendance:95 },
//]
//const menu=['Dashboard','Subjects','Attendance','Results']
//function App() {
  //const [active, setActive] = useState('Dashboard')
  //const cards=[
    //{ title: 'Attendance', value: '92%' },
    //{ title: 'Average Score', value: '85%' },
    //{ title: 'Subject', value: '4'  },
    //{ title: 'Pending Tasks', value: '3' },
    
  //]

//{return (
//<div className="min-h-screen bg-slate md:flex">

  //{/*Sidebar*/}

//<aside className="bg-gray-800 text-white w-64 p-4">
  //<h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
  //<nav className="flex flex-wrap gap-2 md:flex-col">
    //{menu.map((item)=>
    //<button key={item} onClick={()=>setActive(item)}
    //className={'rounded-lg px-4 py-2 ${ active===item?"bg-blue-500":"bg-gray-700"}'}>
    //{item}
    
    //</button>
    //)}
  //</nav>
  //</aside>
  //{/* Main content*/}

//<main className="min-w-0 flex-1 p-4 md:p-8">
  //<header className="mb-8 flex-wrap items-center justify-between gap-4">
    //<div>
      //<h2 className="text-2xl font-bold-text-slate-800">{active}</h2>
      
      //<p className="mt-1 text-slate-500">Welcome to your dashboard</p>
      //<p className="mt-1 text-slate-500">Good Morning, Students!</p>
      //</div>
      //<div className="rounded-xl bg-white px-4 py-3 shadow-sm ">Neha Ojha | 2023-2026 | BCA
    //</div>
    //</header>
    //{active === 'Dashboard' && (
      //<>
      //{/*Summary Cards*/}
      //<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        //{cards.map((cards) =>(
          //<div key={cards.title} className="rounded-lg bg-white p-4 shadow">
           
            //<p className="text-lg font-semibold">{cards.title}</p>
            //<h3 className="text-gray-500">{cards.value}</h3>
             //<h3 className="text-gray-500">{cards.Pending}</h3>
          //</div>

        //))}
        //</section>
          //{/*Subject List*/}
          //<section className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
            //<div className="p-5">
              //<h3 className="text-xl font-bold text-slate-800"> My Subjects</h3>
              //<p className="mt-1 text-sm text-slate-500">Marks and Attendence overview</p>

            //</div>
            //<div className="overflow-x-auto">
              //<table className="w-full border-separate border-spacing-0">
               // <thead>
                 // <tr className="bg-slate-50">
                //    <th className="p-3 text-left text-sm font-semibold text-slate-900">Subject</th>
                  //  <th className="p-3 text-left text-sm font-semibold text-slate-900">Code</th>
                    //<th className="p-3 text-left text-sm font-semibold text-slate-900">Marks</th>
                    //<th className="p-3 text-left text-sm font-semibold text-slate-900">Attendance</th>
                  //</tr>
                //</thead>
                //<tbody>
                 // {subjects.map((subject)=>(
                   // <tr 
                   // key={subjects.name}className="border-t border-slate-100">
                     // <td className="p-4 font-medium">{subject.name}</td>
//<td className="p-4 font-medium">{subject.code}</td>

                      //<td className="p-4">{subject.marks}%</td>
                      //<td className="p-4">
                        //<div className="flex items-center gap-3">
                        //<div className="h-2 rounded-full bg-slate-200">
                         // <div className="h-2 rounded-full bg-blue-500" style={{width:`${subject.Attendance}%`,
                          //}}/>

                         // </div>
                          //{subject.Attendance}%
                        //</div>
                      //</td>
                    //</tr>
                  //))}
               // </tbody>
             // </table>
            //</div>
          //</section>
          //{/*Time Table*/}
          {/*<section className="mt-8  rounded-2xl bg-white shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-slate-800">Time Table</h3>
            <div className="space-y-3">
             <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-semibold text-blue-950">10:00AM-React JS</p>
             <p className="mt-1 text-slate-500">
              Component and  Hooks
              </p>
      </div>
     <div className="rounded-xl bg-slate-50 p-4">
              <p className="font-semibold text-blue-950">12:00PM-Python</p>
             <p className="mt-1 text-slate-500">
              Function and OOP
              </p>
              </div>
              </div>
              </section>
              </>
)}

      
      {active!=='Dashboard'&&(
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800">
            {active}Section
          </h3>
          <p className="mt-2 text-slate-500">
            Your{active.toLowerCase()} information 
            will be displayed here......
          </p>
        </section>

      )
      }
  </main>   
</div>

)
}

export default App*/}
//=====================================================================================================================
import React from "react";
import homeImage from "./assets/home.png";
import { BrowserRouter,Routes,Route } from "react-router-dom";
//import Dashboard from "./Dashboard.jsx";
import Navbar from "./Navbar.jsx";
import Services from "./Services.jsx"
import ServiceDetails from "./ServiceDetails";
import Apply from "./Apply";
import About from "./About.jsx"
import Contact from "./Contact.jsx"
import DigitalBanking from "./DigitalBanking";
import DigitalBankingDetails from "./DigitalBankingDetails";
import InvestInsure from "./InvestInsure.jsx";
import InvestInsureDetails from "./InvestInsureDetails.jsx";
import Login from "./Login.jsx";
import Account from "./Account.jsx";
import MegaMenu from "./MegaMenu.jsx";
import Dashboard from "./Dashboard.jsx";
//import PrivateRoute from "./PrivateRoute";



function Home(){
  return (
    <div className="min-h-screen bg-gray-300 p-10">
      <h1 className="text-4xl font-bold text-purple-700">Welcome to Nova bank</h1>
      <p className="mt-4 text-gray-600">Banking made Simple</p>
       <h5 className="mt-4 text-gray-600">Secure, fast and convenient banking for your everyday needs.</h5>
<section > 
        <img
  src={homeImage}
  alt="Nova Bank"
  className="h-[450px] w-full object-cover"
/>
 <div className="border-2 border-purple-900 bg-blue-950 p-3"><span style={{ color: "white"}}>&copy;2026 Nova Bank. All Rights Reserved.</span></div>
  </section>
    </div>
    
  )
}
function App(){
  return(
    <BrowserRouter>
    <Navbar/>
    <Routes>
       <Route path="/"element={<Home />} />
       <Route path="/services" element={<Services />} />
       <Route path="/services/:serviceId"element={<ServiceDetails />}/>
       <Route path="/apply/:serviceId"element={<Apply />}/>
       <Route path="/about" element={<About />} />
       <Route path="/contact" element={<Contact />} />
    <Route path="/account" element={<Account />} />
       <Route path="/login"element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
       <Route path="/megamenu" element={<MegaMenu />} />
       <Route path="/digital-banking"element={<DigitalBanking />}/>
<Route
  path="/invest-&-insure/:serviceId"
  element={<InvestInsureDetails />}
/>
<Route path="/digital-banking/:category/:serviceId"
element={<DigitalBankingDetails />}
/>
    
     {/*<Route element={<PrivateRoute/>}></Route>*/}
      {/*<Route path="/Dashboard"element={<Dashboard/>}></Route>*/}
  
    </Routes>
    </BrowserRouter>
  );
}
export default App
