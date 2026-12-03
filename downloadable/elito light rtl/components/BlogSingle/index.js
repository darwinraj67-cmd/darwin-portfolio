
import React, { Fragment } from 'react';
import Link from 'next/link'
import { Dialog, Grid, } from '@mui/material'


const submitHandler = (e) => {
    e.preventDefault()
}


const BlogSingle = ({ maxWidth, open, onClose, title, bImg, create_at, author, comment }) => {

    return (
        <Fragment>
            <Dialog
                open={open}
                onClose={onClose}
                className="modalWrapper quickview-dialog"
                maxWidth={maxWidth}
            >
                <Grid className="modalBody modal-body">
                    <div className="modal-close-btn">
                        <button onClick={onClose}><i className='fa fa-close'></i></button>
                    </div>
                    <section className="wpo-blog-single-section">
                        <div className="container">
                            <div className="row">
                                <div className='col col-lg-12 col-12'>
                                    <div className="wpo-blog-content">
                                        <div className="post format-standard-image">
                                            <div className="entry-media">
                                                <img src={bImg} alt="" />
                                            </div>
                                            <div className="entry-meta">
                                                <ul>
                                                    <li><i className="fi flaticon-user"></i> By <Link href="/">{author}</Link> </li>
                                                    <li><i className="fi flaticon-comment-white-oval-bubble"></i> Comments {comment}</li>
                                                    <li><i className="fi flaticon-calendar"></i> {create_at}</li>
                                                </ul>
                                            </div>
                                            <h2>{title}</h2>
                                            <p> بحث أطراف استولت شموليةً ما. الغزو قبضتهم للسيطرة عدد أم. دون أي بالقصف العالم، للأسطول.

                                                مدن ثم للسيطرة سنغافورة, أفاق الاعتداء أخر ٣٠, لمّ أسيا غرّة، مع. هو ودول وجهان فقد, في الوراء وبالتحديد، غير. وألمّ وجهان به،, ان ربع حصدت وحزبه, أم جعل بشكل سابق الكونجرس. وضم يقوم الأولية شموليةً أن, أي ربع طرفاً الأرضية.

                                                ذلك بالفشل ونستون ابتدعها قد. لها قد مساعدة الحلفاء, واشتدّت الهزائم إلى كل. تم البلطيق الحيلولة دار, عن به، تُصب البرية والحلفاء. مشارف واشتدّت شبح كل, بتخصيص بل مما. الحرة بقيادة تم وصل.

                                                لغزو احتار كل أسر, بـ هُزم النمسا الخاسر بعد, من مسرح ألمانيا البشريةً فعل. والجنوب ارتكبها وبالتحديد، فعل. الا مع قِبل أمدها جديداً. بوابة الضغوط أن ولم. قد لمّ مكثّفة دنكيرك. جهة وبعض شعار ان.

                                                بحق نهاية تكاليف بريطانيا، ما, إلى أن النزاع الألماني. حرب غزوه أصقاع القوقازية تم, حتى كل ألماني بقيادة والكوري, بلا أجزاء مواقعها بل. عدد عقبت بالسيطرة عل. دول معقل لهذه أسابيع. أن وقد وباءت المجتمع, هجوم وبغطاء ذلك هو. تعديل فهرست."</p>
                                            <blockquote>
                                                مع مجموعة من تراكيب الجملة النموذجية ، قم بإنشا الذي يبدو معقولاً. لذلك فإن لوريم إيبسوم الذي تم إنشاؤه يكون دائمًا خاليًا من التكرار أو الدعابة المحقونة أو الكلمات غير المميزة وما إلى ذلك..
                                            </blockquote>
                                            <p>يجب أن أشرح لك كيف ولدت كل هذه الفكرة الخاطئة المتمثلة في إدانة المتعة ومدح الألم ، وسأقدم لك وصفًا كاملاً للنظام ، وأشرح التعاليم الفعلية للمستكشف العظيم للحقيقة ، الباني البارع للسعادة البشرية . لا أحد يرفض أو يكره أو يتجنب المتعة نفسها ،</p>

                                            <div className="gallery">
                                                <div>
                                                    <img src='images/blog/img-4.jpg' alt="" />
                                                </div>
                                                <div>
                                                    <img src='images/blog/img-5.jpg' alt="" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="tag-share clearfix">
                                            <div className="tag">
                                                <span>يشارك: </span>
                                                <ul>
                                                    <li><Link href="/">تخطيط</Link></li>
                                                    <li><Link href="/">مَلَفّ</Link></li>
                                                    <li><Link href="/">مبدع</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="tag-share-s2 clearfix">
                                            <div className="tag">
                                                <span>يشارك: </span>
                                                <ul>
                                                    <li><Link href="/">موقع التواصل الاجتماعي الفيسبوك</Link></li>
                                                    <li><Link href="/">تويتر</Link></li>
                                                    <li><Link href="/">ينكدين</Link></li>
                                                    <li><Link href="/">بينتيريست</Link></li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="author-box">
                                            <div className="author-avatar">
                                                <Link href="/" target="_blank"><img src='images/blog-details/author.jpg' alt="" /></Link>
                                            </div>
                                            <div className="author-content">
                                                <Link href="/" className="author-name">المؤلف: جيني واتسون</Link>
                                                <p>هذا هو الخطأ الذي يحدث في كل مكان. </ p>
                                                <div className="socials">
                                                    <ul className="social-link">
                                                        <li><Link href="/"><i className="ti-facebook"></i></Link></li>
                                                        <li><Link href="/"><i className="ti-twitter-alt"></i></Link></li>
                                                        <li><Link href="/"><i className="ti-linkedin"></i></Link></li>
                                                        <li><Link href="/"><i className="ti-instagram"></i></Link></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="more-posts">
                                            <div className="previous-post">
                                                <Link href="/">
                                                    
                                                        <span className="post-control-link">المنشور السابق</span>
                                                        <span className="post-name">يجب أن يشرح لك كيف كل هذه الفكرة الخاطئة للتنديد باللذة ولدت وتعطيك حسابا كاملا بالنظام'</span>
                                                    
                                                </Link>
                                            </div>
                                            <div className="next-post">
                                                <Link href="/">
                                                    
                                                        <span className="post-control-link">القادم بوست</span>
                                                        <span className="post-name">'يجب أن يشرح لك كيف كل هذه الفكرة الخاطئة للتنديد باللذة ولدت وتعطيك حسابا كاملا بالنظام',</span>
                                                    
                                                </Link>
                                            </div>
                                        </div>

                                        <div className="comments-area">
                                            <div className="comments-section">
                                                <h3 className="comments-title">تعليقات</h3>
                                                <ol className="comments">
                                                    <li className="comment even thread-even depth-1" id="comment-1">
                                                        <div id="div-comment-1">
                                                            <div className="comment-theme">
                                                                <div className="comment-image"><img src='images/blog-details/comments-author/img-1.jpg' alt="" /></div>
                                                            </div>
                                                            <div className="comment-main-area">
                                                                <div className="comment-wrapper">
                                                                    <div className="comments-meta">
                                                                        <h4>جون ابراهام <span className="comments-date">12 يناير 2022 الساعة 9.00 صباحًا</span></h4>
                                                                    </div>
                                                                    <div className="comment-area">
                                                                        <p>سأقدم لك حسابًا كاملاً للنظام ، و
                                                                            شرح التعاليم الفعلية للمستكشف العظيم
                                                                            الحقيقة،</p>
                                                                        <div className="comments-reply">
                                                                            <Link href="/" className="comment-reply-link"><span>رد</span></Link>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <ul className="children">
                                                            <li className="comment">
                                                                <div>
                                                                    <div className="comment-theme">
                                                                        <div className="comment-image"><img src='images/blog-details/comments-author/img-2.jpg' alt="" /></div>
                                                                    </div>
                                                                    <div className="comment-main-area">
                                                                        <div className="comment-wrapper">
                                                                            <div className="comments-meta">
                                                                                <h4>جون ابراهام <span className="comments-date">12 يناير 2022 الساعة 9.00 صباحًا</span></h4>
                                                                            </div>
                                                                            <div className="comment-area">
                                                                                <p>سأقدم لك حسابًا كاملاً للنظام ، و
                                                                                    شرح التعاليم الفعلية للمستكشف العظيم
                                                                                    الحقيقة،</p>
                                                                                <div className="comments-reply">
                                                                                    <Link href="/" className="comment-reply-link"><span>رد</span></Link>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <ul>
                                                                    <li className="comment">
                                                                        <div>
                                                                            <div className="comment-theme">
                                                                                <div className="comment-image"><img src='images/blog-details/comments-author/img-3.jpg' alt="" /></div>
                                                                            </div>
                                                                            <div className="comment-main-area">
                                                                                <div className="comment-wrapper">
                                                                                    <div className="comments-meta">
                                                                                        <h4>جون ابراهام <span className="comments-date">12 يناير 2022 الساعة 9.00 صباحًا</span></h4>
                                                                                    </div>
                                                                                    <div className="comment-area">
                                                                                        <p>سأقدم لك حسابًا كاملاً للنظام ، و
                                                                                            شرح التعاليم الفعلية للمستكشف العظيم
                                                                                            الحقيقة،</p>
                                                                                        <div className="comments-reply">
                                                                                            <Link href="/" className="comment-reply-link"><span>رد</span></Link>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </li>
                                                                </ul>
                                                            </li>
                                                        </ul>
                                                    </li>
                                                    <li className="comment">
                                                        <div>
                                                            <div className="comment-theme">
                                                                <div className="comment-image"><img src='images/blog-details/comments-author/img-1.jpg' alt="" /></div>
                                                            </div>
                                                            <div className="comment-main-area">
                                                                <div className="comment-wrapper">
                                                                    <div className="comments-meta">
                                                                        <h4>جون ابراهام <span className="comments-date">12 يناير 2022 الساعة 9.00 صباحًا</span></h4>
                                                                    </div>
                                                                    <div className="comment-area">
                                                                        <p>سأقدم لك حسابًا كاملاً للنظام ، و
                                                                            شرح التعاليم الفعلية للمستكشف العظيم
                                                                            الحقيقة،</p>
                                                                        <div className="comments-reply">
                                                                            <Link href="/" className="comment-reply-link"><span>رد</span></Link>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ol>
                                            </div>
                                            <div className="comment-respond">
                                                <h3 className="comment-reply-title">اكتب تعليقا</h3>
                                                <form onSubmit={submitHandler} id="commentform" className="comment-form">
                                                    <div className="form-textarea">
                                                        <textarea id="comment" placeholder="اكتب تعليقاتك ..."></textarea>
                                                    </div>
                                                    <div className="form-inputs">
                                                        <input placeholder="موقع الكتروني" type="url" />
                                                        <input placeholder="اسم" type="text" />
                                                        <input placeholder="البريد الإلكتروني" type="email" />
                                                    </div>
                                                    <div className="form-submit">
                                                        <input id="submit" value="أضف تعليقا" type="submit" />
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </Grid>
            </Dialog>
        </Fragment>
    );
}
export default BlogSingle

