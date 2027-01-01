import { getPageId } from '@routes/paths'
import { lazy } from 'react'

const loadHome = () => import('@screens/HomeScreen')
const loadAbout = () => import('@screens/AboutScreen')
const loadProjects = () => import('@screens/ProjectScreen')
const loadBlog = () => import('@screens/BlogScreen')
const loadContact = () => import('@screens/ContactScreen')
const loadNotFound = () => import('@components/notFoundScreen/NotFoundScreen')

export const Home = lazy(loadHome)
export const About = lazy(loadAbout)
export const Projects = lazy(loadProjects)
export const Blog = lazy(loadBlog)
export const Contact = lazy(loadContact)
export const NotFound = lazy(loadNotFound)

export const preloadScreen = (path: string) => {
  switch (getPageId(path)) {
    case 'home':
      void loadHome()
      break
    case 'about':
      void loadAbout()
      break
    case 'projects':
      void loadProjects()
      break
    case 'blog':
      void loadBlog()
      break
    case 'contact':
      void loadContact()
      break
  }
}
