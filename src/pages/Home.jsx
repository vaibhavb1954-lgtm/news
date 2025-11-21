import React, { useEffect, useState } from 'react'
import Categories from '../common/Categories';

function Home() {
  let [news, setNews] = useState([]);
  useEffect(() => {
    fetch("https://newsdata.io/api/1/latest?apikey=pub_c76c63659f4b4f0e84d0aadad710da8c&country=in,af,au,pk&language=en,hi,gu&timezone=Asia/Kolkata").then((response) => {
      return response.json();
    }).then((data) => {
      setNews(data["results"])
    })
  }, [])

  return (
    <>
      <main className="position-relative">

        <div className="container">
          <div className="row">
            {/* sidebar-left */}
            <Categories/>

            {/* main content */}
            <div className="col-lg-10 col-md-9 order-1 order-md-2">
              <div className="row">
                <div className="col-lg-8 col-md-12">
                  <div className="latest-post mb-50">
                    <div className="widget-header position-relative mb-30">
                      <div className="row">
                        <div className="col-7">
                          <h4 className="widget-title mb-0">Latest <span>Posts</span></h4>
                        </div>
                        <div className="col-5 text-right">
                          <h6 className="font-medium pr-15">
                            <a className="text-muted font-small" href="#">View all</a>
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="loop-list-style-1">
                      {news.map((value, index) => {
                        return (
                          <>

                            <article className="p-10 background-white border-radius-10 mb-30 wow fadeIn animated">
                              <div className="d-flex">
                                <div className="post-thumb d-flex mr-15 border-radius-15 img-hover-scale">
                                  <a className="color-white" href="single.html">
                                    <img className="border-radius-15" src={value.image_url} alt />
                                  </a>
                                </div>
                                <div className="post-content media-body">
                                  <div className="entry-meta mb-15 mt-10">
                                    <a className="entry-meta meta-2" href="category.html"><span className="post-in text-danger font-x-small">Politic</span></a>
                                  </div>
                                  <h5 className="post-title mb-15 text-limit-2-row">
                                    <span className="post-format-icon">
                                      <ion-icon name="videocam-outline" />
                                    </span>
                                    <a href="single.html">{value.title}</a></h5>
                                  <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                    <span className="post-by">By <a href="author.html">Sean Boynton</a></span>
                                    <span className="post-on">{value.pubDate}</span>
                                    <span className="time-reading">12 mins read</span>
                                  </div>
                                </div>
                              </div>
                            </article>
                          </>
                        )
                      })}



                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12 sidebar-right">
                  {/*Post aside style 1*/}

                  {/*Top authors*/}
                  <div className="sidebar-widget mb-30">
                    <div className="widget-top-auhor border-radius-10 p-20 bg-white">
                      <div className="widget-header widget-header-style-1 position-relative mb-15">
                        <h5 className="widget-title pl-5">Top <span>Sources</span></h5>
                      </div>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Emma - 1034 posts"><img src="https://i.pinimg.com/736x/4b/fb/74/4bfb74abacad9e4503159dded04654ed.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Oliver - 245 posts"><img src="https://i.pinimg.com/736x/de/0d/86/de0d863ba0d2cae3c5ab030e6cc202db.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Sophia - 356 posts"><img src="https://i.pinimg.com/736x/b9/33/49/b93349ba4e5145fac0db116c56022242.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Emili - 152 posts"><img src="https://i.pinimg.com/736x/0f/70/ea/0f70ea0ca2d17b1d55b77a5ce3c30633.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Harry - 245 posts"><img src="https://i.pinimg.com/736x/24/bc/f5/24bcf56b55433a6da4295466407a160a.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Noah - 758 posts"><img src="https://i.pinimg.com/736x/3f/7e/c7/3f7ec7813ee27c16fbec82040189982d.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Isabella - 231 posts"><img src="https://i.pinimg.com/1200x/f6/1b/69/f61b693c366675849d8cc1097672f8ba.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Charlie - 256 posts"><img src="https://i.pinimg.com/1200x/22/7f/cc/227fcc86a98edf0b83af610728d4e500.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Amelia - 652 posts"><img src="https://i.pinimg.com/736x/2b/98/f8/2b98f840007a3d8e377e44e4395439c2.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Jack - 125 posts"><img src="https://i.pinimg.com/736x/b6/5d/41/b65d4157c1fe1d18de3c89cece148d2e.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Elizabeth - 452 posts"><img src="https://i.pinimg.com/736x/b6/cf/46/b6cf46a8901aff54e102cfd8da746b00.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Malcolm - 124 posts"><img src="https://i.pinimg.com/1200x/39/17/39/391739faefdba7a82dce7536c19640ff.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Abigail - 1245 posts"><img src="https://i.pinimg.com/1200x/2f/2c/b6/2f2cb640c676b41580f299dabd6de23a.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Matthew - 1325 posts"><img src="https://i.pinimg.com/736x/2e/34/d0/2e34d0d1d530b9e245888e322ac553e0.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Genesis - 562 posts"><img src="https://i.pinimg.com/736x/a5/3e/71/a53e71cc3b2af37015d43787991c9a60.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Charlie - 256 posts"><img src="https://i.pinimg.com/1200x/d8/2d/16/d82d1625ab26c4e8534d1f059415398e.jpg" alt /></a>
                      <a className="red-tooltip" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Amelia - 652 posts"><img src="https://i.pinimg.com/736x/57/fd/cc/57fdcc8a5957e13026b0fff5646aa803.jpg" alt /></a>
                      <a className="red-tooltip active" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Jack - 125 posts"><img src="https://i.pinimg.com/736x/db/42/98/db4298ab4dbd04c9e9a2395533a01082.jpg" alt /></a>
                    </div>
                  </div>
                  {/*Newsletter*/}

                  {/*Post aside style 2*/}
                  <div className="sidebar-widget">
                    <div className="widget-header mb-30">
                      <h5 className="widget-title">Top <span>Trending</span></h5>
                    </div>
                    <div className="post-aside-style-2">
                      <ul className="list-post">
                        <li className="mb-30 wow fadeIn animated">
                          <div className="d-flex">
                            <div className="post-thumb d-flex mr-15 border-radius-5 img-hover-scale">
                              <a className="color-white" href="single.html">
                                <img src="assets/imgs/thumbnail-2.jpg" alt />
                              </a>
                            </div>
                            <div className="post-content media-body">
                              <h6 className="post-title mb-10 text-limit-2-row"><a href="single.html">Vancouver woman finds pictures and videos of herself online</a></h6>
                              <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                <span className="post-by">By <a href="author.html">K. Marry</a></span>
                                <span className="post-on">4m ago</span>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="mb-30 wow fadeIn animated">
                          <div className="d-flex">
                            <div className="post-thumb d-flex mr-15 border-radius-5 img-hover-scale">
                              <a className="color-white" href="single.html">
                                <img src="assets/imgs/thumbnail-3.jpg" alt />
                              </a>
                            </div>
                            <div className="post-content media-body">
                              <h6 className="post-title mb-10 text-limit-2-row"><a href="single.html">4 Things Emotionally Intelligent People Don’t Do</a></h6>
                              <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                <span className="post-by">By <a href="author.html">Mr. John</a></span>
                                <span className="post-on">3h ago</span>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="mb-30 wow fadeIn animated">
                          <div className="d-flex">
                            <div className="post-thumb d-flex mr-15 border-radius-5 img-hover-scale">
                              <a className="color-white" href="single.html">
                                <img src="assets/imgs/thumbnail-5.jpg" alt />
                              </a>
                            </div>
                            <div className="post-content media-body">
                              <h6 className="post-title mb-10 text-limit-2-row"><a href="single.html">Reflections from a Token Black Friend</a></h6>
                              <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                <span className="post-by">By <a href="author.html">Kenedy</a></span>
                                <span className="post-on">4h ago</span>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="mb-30 wow fadeIn animated">
                          <div className="d-flex">
                            <div className="post-thumb d-flex mr-15 border-radius-5 img-hover-scale">
                              <a className="color-white" href="single.html">
                                <img src="assets/imgs/thumbnail-7.jpg" alt />
                              </a>
                            </div>
                            <div className="post-content media-body">
                              <h6 className="post-title mb-10 text-limit-2-row"><a href="single.html">How to Identify a Smart Person in 3 Minutes</a></h6>
                              <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                <span className="post-by">By <a href="author.html">Steven</a></span>
                                <span className="post-on">5h ago</span>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="wow fadeIn animated">
                          <div className="d-flex">
                            <div className="post-thumb d-flex mr-15 border-radius-5 img-hover-scale">
                              <a className="color-white" href="single.html">
                                <img src="assets/imgs/thumbnail-8.jpg" alt />
                              </a>
                            </div>
                            <div className="post-content media-body">
                              <h6 className="post-title mb-10 text-limit-2-row"><a href="single.html">Blackface Minstrel Songs Don’t Belong in Children’s Music Class</a></h6>
                              <div className="entry-meta meta-1 font-x-small color-grey float-left text-uppercase">
                                <span className="post-by">By <a href="author.html">J.Smith</a></span>
                                <span className="post-on">5h30 ago</span>
                              </div>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>


              <div className="row mb-50 mt-15">
                <div className="col-md-12">
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    </>
  )
}

export default Home