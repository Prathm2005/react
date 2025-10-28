function customrender(  reactelement,container){
    const newelement=document.createElement(reactelement.type)
    newelement.innerHTML=reactelement.children;

    newelement.setAttribute('href',reactelement.props.href);
    // newelement.setAttribute('target',reactelement.props.target);

    container.appendChild(newelement);
}

const reactelement={
    type:'a',
    props:{
        href:'https://google.com',
        // target:'_blank',


    },
    children:'Visit the google'
}

const maincomtainer=document.querySelector('#root');

customrender(reactelement,maincomtainer)