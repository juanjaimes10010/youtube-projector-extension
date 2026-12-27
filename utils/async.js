export const to = async (promise) => promise.then( data => [null, data]).catch( error => [error, null])
