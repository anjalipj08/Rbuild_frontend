import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <div style={{textAlign:'center', backgroundColor:'rgb(16, 45, 94)',color:'white', height:159}}>
      <h3 style={{padding:10}}>Social Media Links</h3>
      <div style={{padding:10}}>
        <FaTwitter style={{marginRight:10}} size={30}/>
        <FaFacebookF  style={{marginRight:10}} size={30} />
        <FaInstagram  style={{marginRight:10}} size={30} />
        <FaWhatsapp  style={{marginRight:10}} size={30} />
      </div>
      <p >Counter Corporation 2025</p>
    </div>
  )
}

export default Footer