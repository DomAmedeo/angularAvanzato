import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

interface Post{
  userId: number,
  id: number,
  title: string,
  body: string
}

@Component({
  selector: 'app-http-server',
  imports: [],
  templateUrl: './http-server.html',
  styleUrl: './http-server.css',
})
export class HttpServer {
  http = inject(HttpClient)

  posts = signal<Post[]>([])
  loading = signal(false)

  url= 'http://localhost:3000/posts'
  loadPosts(){
      this.loading.set(true)
    this.http.get<Post[]>(this.url).subscribe(
      async (res) => {
        await new Promise(resolve=>setTimeout(resolve,3000))
        this.loading.set(false)
        this.posts.set(res.reverse())
      }
    )
  }

  addPosts(){
    const post:Post= {
      userId:1,
      title: 'the title',
      body:'Angular framework',
      id:0
    }
    this.http.post<Post>(this.url, post).subscribe( (res)=>
      this.posts.update(v =>[...v, res]))
  }

  ngOnInit(){
    // this.loadPosts()
  }

}
