import React from "react";
import {FaCopyright, FaFacebook, FaFacebookMessenger, FaInstagram} from "../UI/Icons";
import {Link as RouterLink} from "react-router-dom";

function Footer() {
  return (
    <div className='flex flex-col overflow-hidden'>
      <div className='w-full flex flex-row text-center bg-gray-200 py-1'>
        <div className='md:w-full md:max-w-[1080px]  mx-auto flex md:flex-row flex-col  text-sm md:items-start items-center justify-center'>
          <RouterLink
            to='/Regulamin-Sesji'
            onClick={() => {
              window.scrollTo(0, 0);
            }}
            className='  md:w-[50%]  h-full'
          >
            <span className='hover:text-gray-500 tracking-[5px] text-center font-light text-titleGray'>
              Regulamin Sesji
            </span>
          </RouterLink>
          <RouterLink
            to='/Polityka-Prywatności'
            onClick={() => {
              window.scrollTo(0, 0);
            }}
            className='  md:w-[50%]  h-full'
          >
            <span className='hover:text-gray-500 tracking-[5px] font-light text-titleGray text-center'>
              Polityka Prywatności
            </span>
          </RouterLink>
        </div>
      </div>
      <div className='w-full py-8 bg-gray-100 mx-auto flex flex-col justify-evenly  items-center'>
        <div className='md:w-full md:max-w-[1080px] h-auto flex md:flex-row flex-col justify-center items-center md:justify-around mx-auto space-y-4 md:space-y-0  md:items-start'>
          <div className='md:w-[33%] cursor-default flex flex-row gap-x-0 justify-center items-center tracking-[5px] font-light text-titleGray'>
            <span>Patrycja Dawid</span>
            <FaCopyright className='' />
          </div>
          <div className='w-[33%] h-full  flex flex-row justify-center items-center gap-x-2'>
            <a href='https://m.me/patrycjadawidfotografia' target='_blank' rel='noopener noreferrer' aria-label='Messenger'>
              <FaFacebookMessenger className='text-white text-3xl' />
            </a>
            <a href='https://www.facebook.com/patrycjadawidfotografia?locale=pl_PL' target='_blank' rel='noopener noreferrer' aria-label='Facebook'>
              <FaFacebook className='text-white text-3xl' />
            </a>
            <a href='https://www.instagram.com/patrycjadfotografia/' target='_blank' rel='noopener noreferrer' aria-label='Instagram'>
              <FaInstagram className='text-white text-3xl' />
            </a>
          </div>
          <p className=' text-center md:w-[33%] tracking-[5px] font-light text-titleGray'>
            Realizacja:{" "}
            <a
              href='https://x.com/Dewu54082478'
              className='cursor-pointer hover:text-gray-500 mb-4 tracking-[5px] font-light text-titleGray'
            >
              Wiktor Dawid
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
