import axios from 'axios'

import { useContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import Ct from './Ct'
import { useRef } from 'react'
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const Hallticket = () => {
    let [data,setData]=useState({})
    let obj=useContext(Ct)
    let pdfref=useRef()
    useEffect(()=>{
      
        axios.get(`https://v25hfs1resbkend-1.onrender.com/search/${obj.state._id}`).then((res)=>{
            setData(res.data[0])
           
        })

    },[])
    let dwl=async () => {
    const element = pdfref.current;

    const canvas = await html2canvas(element, {
      scale: 2,          // better quality
      useCORS: true
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("ht.pdf");
  };
  return (<>
    <div className='con' ref={pdfref}>
        <p>Name:{data.name}</p>
        <p>HAllNo:{data.hno}</p>
        <p>E-mail:{data._id}</p>
        <p>Phno:{data.phno}</p>

    </div>
    <button onClick={dwl}>Download</button>
    </>
  )
}

export default Hallticket