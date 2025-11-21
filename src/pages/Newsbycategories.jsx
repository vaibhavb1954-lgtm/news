import React, { useEffect, useState } from 'react'
import Categories from '../common/Categories';
import { useLocation } from 'react-router-dom';

function Newsbycategories() {

    let [news, setNews] = useState([]);
    
    let category = useLocation().pathname.split("/")[2];
    console.log(category);
    

    useEffect(() => {
        fetch(`https://newsdata.io/api/1/latest?apikey=pub_c76c63659f4b4f0e84d0aadad710da8c&country=af,in,pk&language=en,gu,hi&category=${category}&timezone=Asia/Kolkata`).then((response) => {
            return response.json();
        }).then((data) => {
            setNews(data["results"])
        })
    }, [category])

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

export default Newsbycategories