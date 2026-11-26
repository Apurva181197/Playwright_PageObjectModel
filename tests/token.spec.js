async function getBearerToken(request) {
   const response = await request.post(
       'https://eu.dif-dev.red.rexelgroup.global:444/stub/api/oauth/token',
       {
           data: {
               username: 'daemon',
               password: 'test'
           }
       }
   );
   if (!response.ok()) {
       throw new Error(
           `Token generation failed: ${response.status()}`
       );
   }
   const responseBody = await response.json();
   // Change access_token to your actual response field
   return responseBody.access_token;
}
export { getBearerToken };