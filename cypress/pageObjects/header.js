

class headerLink {
  getHeaderLink(linkText) {
    return cy.contains('.panel.header a', linkText); // Sign In, Create Account
  }

  getNavLink(linkText) {
    return cy.contains('.navigation a', linkText); // Women, What's New, Men...
  }
  getMenuItems(linkText) {
    // return cy.get('.submenu a').contains(menuItems);
    return cy.contains('a', linkText);
    // return cy.contains('a', menuItemText);
  }
}

class getUrl{
    getUrl(path){
        return cy.url().should('include', path)
    }
}

class getLogo{
    getLogo(){
        return cy.get('.logo');
    }
}

export {headerLink, getUrl, getLogo};