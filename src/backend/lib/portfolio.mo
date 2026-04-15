import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/portfolio";

module {
  public func getPortfolioItems(items : List.List<Types.PortfolioItem>) : [Types.PortfolioItem] {
    Runtime.trap("not implemented");
  };

  public func addPortfolioItem(
    items : List.List<Types.PortfolioItem>,
    item : Types.PortfolioItem,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func getCaseStudies(studies : List.List<Types.CaseStudy>) : [Types.CaseStudy] {
    Runtime.trap("not implemented");
  };

  public func addCaseStudy(
    studies : List.List<Types.CaseStudy>,
    study : Types.CaseStudy,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func submitContact(
    submissions : List.List<Types.ContactSubmission>,
    input : Types.ContactInput,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func getContactSubmissions(submissions : List.List<Types.ContactSubmission>) : [Types.ContactSubmission] {
    Runtime.trap("not implemented");
  };
};
