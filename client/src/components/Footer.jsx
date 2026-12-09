import React from 'react'
import css from './Footer.module.css'
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CopyrightIcon from '@mui/icons-material/Copyright';

function Footer() {

  return (
    <div className={css.main}>
          <ul className={css.socialIcons}>
            <li><a href="https://www.youtube.com/channel/UCJmYjq1g5jf_JoxyDHTgW-w" rel="noreferrer" target="_blank"><YouTubeIcon fontSize='large'/></a></li>
            <li><a href="https://www.instagram.com/vi_arts__/" rel="noreferrer" target="_blank"><TwitterIcon fontSize='large'/></a></li>
            <li><a href="https://www.instagram.com/vi_arts__/" rel="noreferrer" target="_blank"><InstagramIcon fontSize='large'/></a></li>
            <li><a href="https://github.com/vishnuvardhan15" rel="noreferrer" target="_blank"><GitHubIcon fontSize='large'/></a></li>
            <li><a href="https://github.com/vishnuvardhan15" rel="noreferrer" target="_blank"><LinkedInIcon fontSize='large'/></a></li>
          </ul>
          <p className={css.copyright}><CopyrightIcon fontSize='small'/> {new Date().getFullYear()} <a href='https://github.com/vishnuvardhan15'>Vishnu</a> | All Rights Reserved</p>
    </div>
  )
}

export default Footer