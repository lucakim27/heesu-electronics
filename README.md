# heesu-store

A store website with DummyJSON API to practice frontend best practice

## to-do list

1. follow the web-dashboard scss structure
2. implement user authentication with vuex state management in store
3. apply atomic design across components
4. apply lifecycle hooks, composition APIs, template directives and Composables
5. practice git branch out, pull request and merge pr
6. request products & authentication from DummyJSON api
7. implement cookie based authentication
8. implement unittest

## where are the tokens from the user authentication stored?

- accessToken: short life (15 minutes), proves who the user is. used when asking the api "who am i" (/auth/me)
- refreshToken: lives longer, only used to get a new accessToken (/auth/refresh)
- both tokens are stored in the browser as HttpOnly cookies, set by the DummyJSON api. javascript cant read them so if someone injects a script (XSS) it cant steal the tokens
- vuex only stores the user info & isAuthInitialized (true after the first check is done). our code never touches the tokens!

### why not localStorage?

- any script on the page can read localStorage
- i tested cookies: when the page is on localhost & the api is on DummyJSON.com the browser does not send the cookies (cross-site). on DummyJSON.com itself it works
- so in dev, vite proxies /api to DummyJSON.com (vite.config.ts) and then the cookies work because it is same-site

### Login:

1. user enters id & password and clicks the login button
2. login function (in store/modules/auth.ts) runs which calls login function in authService and then fetchUser
3. authService.login posts to /api/auth/login and the server sends back both tokens as cookies (Set-Cookie)
4. browser saves the cookies. fetchUser calls /api/auth/me and the browser attaches cookie header which contains both tokens for the api request!
5. server reads the accessToken from the cookie and sends back the user. store saves the user so the header shows the avatar

### Refresh the page:

1. main.ts runs fetchUser when the app starts. the store forgot the user because of the refresh but the cookies are still in the browser
2. browser attaches the cookies to /api/auth/me. if the accessToken is still valid the server sends the user back
3. if the server says 401 or 403 which means accessToken is expired
4. authService.refresh posts to /api/auth/refresh. the server reads the refreshToken from the cookie and sets new cookies
5. then we call /api/auth/me again. if this fails too the user stays logged out
6. isAuthInitialized becomes true either way so the ui knows the check is finished

### Logout:

1. user clicks sign out, logout function in the store calls authService.logout
2. DummyJSON does not have a logout endpoint and javascript cant delete HttpOnly cookies, so the vite dev server has its own /api/auth/logout route that expires both cookies (vite.config.ts, dev only)
3. the store clears the user

## practice list

- html
  - semantic tags
  - ARIA attributes
  - keyboard navigation
- css
  - flexbox
  - grid
- scss
  - variables
  - nested rules
  - mixins
- media queries
- component architecture
  - atomic design
  - content projection (slots / children)
  - declarative DOM behaviors (directives / actions)
  - reusable stateful logic (composables / hooks)
  - dependency injection
  - lifecycle management
- reactivity & state Management
  - local reactive state & derived state
  - global store architecture
- client side routing & navigation guards
  - directives
  - slots
- state management
- unit/component testing
- data fetching
- error handling
- type safety
- functional programming
- linting
