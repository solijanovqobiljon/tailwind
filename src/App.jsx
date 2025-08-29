import React from 'react';
import "./App.css";
import backgroundImage from './assets/background.png';
import logo from './assets/logo.png';
import { HiBars3 } from "react-icons/hi2";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaBehance } from "react-icons/fa";
import { IoBasketballOutline } from "react-icons/io5";
import { PiPaintBrushBroadLight } from "react-icons/pi";
import { GoMegaphone } from "react-icons/go";
import { TbTransformPointBottomLeft } from "react-icons/tb";
import { IoEarthOutline } from "react-icons/io5";
import { LuBox } from "react-icons/lu";
import { PiCarBattery } from "react-icons/pi";
import { FaApple } from "react-icons/fa";
import { PiAtom } from "react-icons/pi";
import { FaBlackberry } from "react-icons/fa";
import { TfiDropboxAlt } from "react-icons/tfi";
import { DiEnvato } from "react-icons/di";
import { GrFirefox } from "react-icons/gr";
import { GoDotFill } from "react-icons/go";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";

import im1 from "./assets/bir.png"
import im2 from "./assets/ikki.png"
import im3 from "./assets/uch.png"
import im4 from "./assets/tor.png"
import im5 from "./assets/besh.png"
import im6 from "./assets/olti.png"
import im7 from "./assets/brat.png"
import last from "./assets/last.png"
import last1 from "./assets/flogo.png"
function App() {
  return (
    <div className="h-[900vh]"  >
      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100vh',
          width: '100%',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 0
        }}
      >
      </div>
      <div id='banner1' className='w-[100%] h-[130vh] bg-amber-700'
        style={{
          position: 'relative',
          zIndex: 10,
          backgroundColor: 'rgba(0, 0, 0, 0.6)'
        }}>
        <div id="birinchiQator" className='pt-[35px]  ' >
          <img src={logo} alt="" className='w-[80px] ml-[40px] ' />
          <div id="menyu" className='flex items-center gap-[10px]  text-[25px] w-[130px] h-[50px] bg-[black] p-[20px]' style={{ position: 'fixed', right: '40px', top: '27px' }} >
            <p className='text-[green] text-[18px]'  >MENU</p>
            <div id="bars" className='text-amber-50 text-[32px]'><HiBars3 />
            </div>
          </div>
        </div>
        <div id="ikkinchiQator" className='w-[93%] h-[400px]  mt-[100px] m-auto flex justify-around  gap-[340px]'>
          <div id="text" className='ml-[100px]'>
            <h4 className='text-[gray] text-[26px]'>Welcome to Glint</h4>
            <h1 className='text-amber-50 text-[58px] w-[690px] font-[800]'>We are a creative group
              of people who design
              influential brands and
              digital experiences.</h1>
            <div id="buttons" >
              <button className='w-[250px] h-[60px] bg-[black] border border-solid border-white hover:bg-[white] hover:text-[black]  transition duration-400 ease-in-out cursor-pointer'>START A PROJECT</button>

              <button className='w-[250px] h-[60px] bg-[black] border border-solid border-white hover:bg-[white] hover:text-[black]  transition duration-400 ease-in-out cursor-pointer'>MORE ABOUT US</button>
            </div>
          </div>


          <div id="icons">
            <div id="icon"><FaFacebookF /></div>
            <div id="icon"><FaTwitter /></div>
            <div id="icon"><FaInstagram /></div>
            <div id="icon"><FaBehance /></div>
            <div id="icon"><IoBasketballOutline /></div>
          </div>



        </div>
        <div id="uchinchiBanner" className='w-[100%] h-[130vh] bg-green-600 text-center  mt-[230px] pt-[100px]'>
          <h1 className='text-black text-[25px] font-[500]'>HELLO THERE</h1>
          <h1 className='text-[white] text-[90px] font-[600] mt-[-20px]'>We Are Glint</h1>
          <hr className='m-auto w-[500px] text-[#61c475] ' />
          <p className='text-[26px] w-[990px] m-auto mt-[60px]'>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.</p>

          <div id="counter" className='flex m-auto w-[100#] gap-[50px] mt-[100px] pl-[160px]' >
            <div id="count" className='text-[95px] font-[500] text-amber-50 w-[250px] border-r amber-00  '>127 <p className='text-[20px] w-[240px] text-[black]'>Awards Received</p></div>
            <div id="count" className='text-[95px] font-[500] text-amber-50 border-r [gray] w-[260px] '>1505 <p className='text-[20px] w-[260px] text-[black]'>Cups of Coffee</p></div>
            <div id="count" className='text-[95px] font-[500] text-amber-50 border-r w-[250px]'>109 <p className='text-[20px] w-[250px] text-[black]'>Projects Completed</p></div>
            <div id="count" className='text-[95px] font-[500] text-amber-50  w-[250px]'>102 <p className='text-[20px] w-[250px] text-[black]'>Happy Clients</p></div>
          </div>
        </div>
        <div id="tortinchiBanner" className='w-[100%] h-[180vh] bg-[white] pt-[100px] text-center'>
          <h1 className='text-emerald-500 text-[23px] font-[600]'> What We Do</h1>
          <p className='text-[50px] w-[900px] m-auto font-[700]'>We’ve got everything you need to launch and grow your business</p>
          <hr className='text-[#cfcdcd]  w-[600px] m-auto mt-[40px]' />

          <div id="textsAbout" className='m-auto w-[1200px] flex flex-wrap gap-[90px] pt-[80px]'>
            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><PiPaintBrushBroadLight /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               
            </div>

            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><TbTransformPointBottomLeft /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               
            </div>
            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><GoMegaphone /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               
            </div>
            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><IoEarthOutline /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               
            </div>
            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><LuBox /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               
            </div>
            <div id="text " className='flex text-left '>
              <div id="icone" className='text-emerald-600 text-[80px]'><PiCarBattery /></div>
              <div id="texts" className='ml-[30px]'>
                <h1 className='text-[black] text-[40px] font-[600] mt-[-7px]'>Brand Identity</h1>
               <p className='text-[gray] w-[400px] text-[18px] mt-[10px]'>Nemo cupiditate ab quibu sdam quaerat impedit magni. Earum suscipit ipsum laudantium. Quo delectus est. Maiores voluptas ab sit natus veritatis ut. Debitis nulla cumque veritatis. Sunt suscipit voluptas ipsa in tempora esse soluta sint.</p>
               </div>
               

            </div>
            



            
          </div>
        </div>
        <div id="beshinchiBanner" className='w-[100%] h-[370vh] bg-amber-50'>
<div id="black" className='w-[100%] h-[95vh] bg-black text-center pt-[100px]'>
<h1 className='text-emerald-400 text-[20px] font-[500] '>RESENT WORKS</h1>
<p className='text-amber-50 text-[46px] w-[700px] m-auto font-[500]'>We love what we do, check out some of our latest works</p>
<hr className='text-emerald-800 w-[500px] m-auto mt-[50px]' />
<div id="imgs " className='w-[1100px] m-auto flex flex-wrap mt-[50px]'>
  <img className='w-[50%] h-[600px]' src={im1} alt="" id="i1" /> 
  <img className='w-[50%] h-[740px]' src={im2} alt="" id="i1" /> 
  <img className='w-[50%] h-[650px] mt-[-140px]' src={im3} alt="" id="i1" /> 
  <img className='w-[50%] h-[650px]' src={im4} alt="" id="i1" /> 
  <img className='w-[50%] h-[650px] mt-[-140px]' src={im5} alt="" id="i1" /> 
  <img className='w-[50%] h-[650px] ' src={im6} alt="" id="i1" /> 
</div>
</div>
        </div>
        <div id="oltinchiBanner" className='w-[100%] h-[160vh] bg-gray-400 text-center pt-[50px]'>
        <h1 className='text-[21px] text-emerald-300 font-[500] '>OUR CLIENTS</h1>
        <p className='text-[45px] w-[730px] m-auto font-[500]'>Glint has been honored to partner up with these clients</p>
        <div id="iconsPart" className=' w-[70%]  h-[200px] m-auto flex gap-1 text-[99px] justify-around pt-[50px]'>
          <div id="a"><FaApple /></div>
          <div id="a"><PiAtom /></div>
          <div id="a"><FaBlackberry /></div>
          <div id="a"><TfiDropboxAlt /></div>
          <div id="a"><DiEnvato /></div>
          <div id="a"><GrFirefox /></div>
        </div>
        <div id="dots" className='flex justify-center text-[24px] text-gray-500'>
        <GoDotFill className='text-emerald-600' />
        <GoDotFill />
        <GoDotFill />
        <GoDotFill />
        </div>
        <hr className='w-[390px] m-auto mt-[30px] text-gray-500' />
        <div id="b" className='w-[1200px] h-[250px] m-auto mt-[40px] flex  items-center'>
        <FaArrowLeftLong className='text-[40px]' /> 
        <p className='text-[30px] w-[70%] m-auto'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio expedita voluptates, harum aperiam dolore quaerat eius vitae repudiandae error quidem quos recusandae, cupiditate iure voluptatum numquam minus unde a deleniti!</p><FaArrowRightLong className='text-[40px]'/>
        </div>
        <div id="img" className=''> 
          <img src={im7} className=' w-[100px] h-[100px] border rounded-[50%] m-auto mt-[30px]' alt="" />
          <h1 className='text-[20px] font-[600]'>Satya Nadella</h1>
          <p>CEO.Micrasoft</p>
            </div>
        </div> 
        <div id="yettinchiBanner" className='w-[100%] h-[190vh] '  style={{
          backgroundImage: `url(${last})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '190vh',
          width: '100%',
          top: 0,
          left: 0,
          zIndex: 0
          }}>
          <div id="yettiIchki" 
           style={{
            zIndex: 10,
            backgroundColor: 'rgba(0, 0, 0, 0.6)'
          }} className='w-[100%] h-[190vh] text-center pt-[70px]'>
<h1 className='text-emerald-500 text-2xl font-[500]' >CONTACT US</h1>
 <h1 className='text-amber-50 text-7xl w-[990px] m-auto'>Reach out for a new project or just say hello</h1>

 <div id="loginPage" className='w-[70%] h-[70%]  m-auto mt-[50px] flex' >
<div id="half1" className='w-[60%] h-[100%] p-[50px] text-left'>
<h1 className='text-amber-50 '>SEND US A MESSAGE  </h1>
<input type="text" placeholder='Your Name'  className='w-[100%] h-[80px]  text-amber-50 mt-[20px] pl-[10px] pt-[20px]  border-b border-gray-800 focus:border-green-500 outline-none '/>
<input type="text"  placeholder='Your E-mail' className='w-[100%] h-[80px] text-amber-50  mt-[20px] pl-[10px] pt-[20px] border-b border-gray-800 focus:border-green-500 outline-none '/>
<input type="text"  placeholder='Your Subject' className='w-[100%] h-[80px]  text-amber-50 mt-[20px] pl-[10px] pt-[20px]  border-b border-gray-800 focus:border-green-500 outline-none '/>
<input type="text"  placeholder='Your Message' className='w-[100%] h-[250px]  text-amber-50 mt-[20px] pl-[10px] pt-[-300px] border-b border-gray-800 focus:border-green-500 outline-none '/>
<button className='w-[100%] h-[45px] bg-emerald-400 text-amber-50 text-[20px] font-[500] mt-[110px]'>  SUBMIT</button>
</div>
<div id="half2" className='w-[40%] h-[100%] bg-black text-left p-[30px]'>
<h1 className='text-amber-50 font-[500]'>CONTACT INFO  </h1>
<h1 className='text-emerald-400 mt-[100px] text-[20px]'>Where to Find Us</h1>
<p className='text-[18px] w-[245px] text-gray-600'>1600 Amphitheatre Parkway
Mountain View, CA <br />
94043 US</p>




<h1 className='text-emerald-400 mt-[100px] text-[20px]'>Email Us At</h1>
<p className='text-[18px] w-[245px] text-gray-600'>contact@glintsite.com
info@glintsite.com

</p>




<h1 className='text-emerald-400 mt-[100px] text-[20px]'>Call Us At</h1>
<p>
  <p className='text-[18px] w-[245px] mt-[10px] text-gray-600'>Phone: (+63) 555 1212</p>
<p className='text-[18px] w-[245px] mt-[10px] text-gray-600'>Mobile: (+63) 555 0100</p>
<p className='text-[18px] w-[245px] mt-[10px] text-gray-600'>Fax: (+63) 555 0101</p>

</p>


<div id="social " className='text-[white] flex text-[24px] gap-[14px] mt-[80px]'>
<FaFacebookF />
<FaTwitter />
<FaInstagram />
<FaBehance />
<IoEarthOutline />
</div>


</div>
 </div>
          </div>
          </div> 

          <div id="footer" className='w-[100%] h-[80vh] bg-black flex pl-[260px] pt-[200px] gap-[45px]'>
          <div id="tHalf">
            <img className='w-[90px]' src={last1} alt="" />
            <p className='text-gray-600 w-[420px] mt-[30px]'>Proin eget tortor risus. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Nulla porttitor accumsan tincidunt. Nulla porttitor accumsan tincidunt. Quaerat voluptas autem necessitatibus vitae aut.</p>
            <p>© Copyright Glint 2022</p>
          </div>

          <div id="tHalf">
            <h1 className='text-gray-100'>Get Notified</h1>
            <p className='text-gray-600 w-[390px] mt-[30px]'>Quia quo qui sed odit. Quaerat voluptas autem necessitatibus vitae aut non alias sed quia. Ut itaque enim optio ut excepturi deserunt iusto porro.</p>
            <div id="inpp" className='flex text-center mt-[30px]'><MdOutlineMail className='text-gray-50 text-4xl ' /><input className='text-gray-500 outline-none ml-[10px] '  placeholder='Email Adddress' type="text" /> <button className='bg-emerald-500 w-[90px] text-[15px] text-amber-50'>SUBSCRIBE</button></div>
          </div> 

          </div>
      </div>
    </div>
  );
}

export default App;