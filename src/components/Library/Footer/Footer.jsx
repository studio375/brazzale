import { fetchAPI } from "@/helpers/api/fetch-api";
import parse from "html-react-parser";
import "./footer.scss";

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
        <footer className="siteFooter"> 
            <div className="social">social</div>
            <div className="footerInner">{items}</div>
            <div className="footerBottom">{bottom}</div>
        </footer>
    );
}