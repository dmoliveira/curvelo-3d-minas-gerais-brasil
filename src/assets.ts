// A short interruption on Pages can otherwise poison the first map visit
// or reject the entire material batch. Give the affected file one fresh URL.
export async function loadAsset<T>(url:string,read:(source:string)=>Promise<T>){
  try{return await read(url)}
  catch{
    await new Promise(resolve=>setTimeout(resolve,320))
    return read(url+(url.includes('?')?'&':'?')+'retry=1')
  }
}
