'use server'
import { cookies} from 'next/headers'

/**
 * @function deleteCookie - This action deletes a cookie specified by parameters.
 * @param {string} cookie - Cookie to delete
 */
export async function deleteCookie(cookieName) {
  (await cookies()).delete(cookieName)
}

export async function createCookie(name, value, expires = 1) {

  const date = new Date();
  date.setDate(date.getDate() + expires); 

  const cookieStore = await cookies()
  cookieStore.set({
    name,
    value,
    httpOnly: true,
    path: '/',
    secure: true,
    expires : date
  })
}
// This action check that the user is authenticated and valid.
export async function getCookie(name) {
  // It checks for the existence of the token in the cookies.
  const cookieStore = await cookies()

  const cookie = cookieStore.get(name)?.value
  if (cookie) {
      return { cookie , success: true }
  } else {
    return { cookie : false ,success: false }
  }
}

export async function hasCookie(name) {
  // It checks for the existence of the token in the cookies.
  const cookie = cookies().has(name)
  return cookie
}