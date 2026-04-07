import { fetchAPI } from "@/helpers/api/fetch-api";
import parse from "html-react-parser";
import "./footer.scss";
import BigText from "../Big Text/bigText";
import Paragraph from "../Paragraph/paragraph";

export async function Footer() {
    var widgets = await fetchAPI("widgets", {});
    console.log(widgets);
    var items = widgets.filter((widget) => widget.sidebar !== "sidebar-bottom").map((widget) => {
        return (<div className="singleCol" key={widget.id}>{parse(widget.rendered)}</div>);
    });  
    var bottom = widgets.filter((widget) => widget.sidebar === "sidebar-bottom").map((widget) => {
        return (<div className="singleCol" key={widget.id}>{parse(widget.rendered)}</div>);
    });
    return (
        <>
            <div className="endOfPage boxed">
                <div className="container">
                    <div className="left"><BigText text="La più antica azienda casearia e il 1° gruppo carbon neutro in Italia." /></div>
                    <div className="right"><Paragraph text="Tradizione e Sostenibilità" /></div>
                </div>
            </div>
            <footer className="siteFooter"> 
                <div className="social">social</div>
                <div className="footerInner">{items}</div>
                <div className="footerBottom">{bottom}</div>
            </footer>
        </>
    );
}