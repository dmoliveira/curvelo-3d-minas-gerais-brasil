// Print one version for GitHub Releases. Local changelog links must point
// to that tag, even when newer versions have replaced the gallery.
import {readFileSync} from 'node:fs'

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8')
const current=JSON.parse(read('package.json')).version
const project='https://github.com/dmoliveira/curvelo-3d-minas-gerais-brasil'
const sections=read('CHANGELOG.md').split(/^## /m).slice(1)
const notes=new Map()
for(const section of sections){
  const [heading,...lines]=section.split('\n')
  const match=heading.match(/^\[(\d+\.\d+\.\d+)\]\(([^)]+)\) · (.+)$/)
  if(!match)throw Error('Invalid release heading '+heading)
  const [,version,link,title]=match
  const body=lines.join('\n').trim()
  if(notes.has(version)||!body||link!==project+'/releases/tag/v'+version)
    throw Error('Check notes and release link for '+version)
  notes.set(version,{title,body})
}
if(notes.keys().next().value!==current)throw Error('Add release notes for '+current+' at the top of CHANGELOG.md')
const version=(process.argv.slice(2).find(s=>s!=='--title')??current).replace(/^v/,'')
const note=notes.get(version)
if(!note)throw Error('No release notes for '+version)
const tag='v'+version
if(process.argv.includes('--title'))console.log(tag+' · '+note.title)
else console.log(note.body.replace(/\]\((?!https?:|#)([^)]+)\)/g,']('+project+'/blob/'+tag+'/$1)'))
