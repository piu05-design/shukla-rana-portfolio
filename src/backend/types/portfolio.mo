module {
  public type Category = {
    #creativeFiction;
    #blog;
    #youtube;
    #instagram;
    #caseStudy;
  };

  public type PortfolioItem = {
    id : Nat;
    title : Text;
    category : Category;
    description : Text;
    excerpt : Text;
    content : Text;
    tags : [Text];
    datePublished : Int;
  };

  public type CaseStudy = {
    id : Nat;
    title : Text;
    clientChallenge : Text;
    writingProcess : Text;
    results : Text;
    beforeSnapshot : Text;
    afterSnapshot : Text;
    metrics : [Text];
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    projectDescription : Text;
    submittedAt : Int;
  };

  public type ContactInput = {
    name : Text;
    email : Text;
    projectDescription : Text;
  };
};
