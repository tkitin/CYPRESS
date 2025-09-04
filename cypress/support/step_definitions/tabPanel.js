import {Then } from "@badeball/cypress-cucumber-preprocessor";
import { headerLink } from "../../pageObjects/header";


const header = new headerLink();

Then ('I should see the {string},{string} and {string} categories', function (link1, link2, link3){
  header.getMenuItems(link1).should("be.visible");
  header.getMenuItems(link2).should("be.visible");
  header.getMenuItems(link3).should("be.visible");
});
