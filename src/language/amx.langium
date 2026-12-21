grammar AMX

entry Model:
    statements+=Statement*;

type NamedDeclaration =
    VariableDeclaration | InputDeclaration | TypeDeclaration | EnumDeclaration | FunctionParameter
    | FunctionDeclaration | DimensionDeclaration | UnitDeclaration | TableDeclaration
    | ChartDeclaration | DiagramDeclaration;

Statement:
    VariableDeclaration | AssignmentStatement | ShowStatement | ImportDeclaration
    | ExportNamesDeclaration | DimensionDeclaration | UnitDeclaration | InputDeclaration
    | TypeDeclaration | EnumDeclaration | FunctionDeclaration | ForStatement
    | BracedIfStatement | AddStatement | RemoveStatement | TableDeclaration
    | ChartDeclaration | DiagramDeclaration;

VariableDeclaration infers VariableDeclaration:
    exported?='export'? 'let' name=ID (':' annotation=TypeReference)? '=' expression=Expression;

AssignmentStatement infers AssignmentStatement:
    name=ID operator=('=' | '+=') expression=Expression;

ShowStatement infers ShowStatement:
    'show' name=ID;

ImportDeclaration infers ImportDeclaration:
    'import' '{' names+=ID (',' names+=ID)* '}' 'from' path=STRING;

ExportNamesDeclaration infers ExportNamesDeclaration:
    'export' '{' names+=ID (',' names+=ID)* '}';

DimensionDeclaration infers DimensionDeclaration:
    exported?='export'? 'dimension' name=ID ('=' expression=Expression)?;

UnitDeclaration infers UnitDeclaration:
    exported?='export'? 'unit' name=ID (':' dimension=ID | '=' expression=Expression);

InputDeclaration infers InputDeclaration:
    'input' name=ID ':' annotation=TypeReference;

TypeDeclaration infers TypeDeclaration:
    exported?='export'? 'type' name=ID ('extends' parents+=ID (',' parents+=ID)*)? '{' fields+=RecordTypeField* '}';

RecordTypeField infers RecordTypeField:
    override?='override'? name=ID optional?='?' ':' annotation=TypeReference ('=' defaultExpression=Expression)?;

EnumDeclaration infers EnumDeclaration:
    exported?='export'? 'enum' name=ID '=' '{' members+=EnumMember* '}';

EnumMember infers EnumMember:
    name=ID ('=' value=Expression)? ','?;

FunctionDeclaration infers FunctionDeclaration:
    exported?='export'? 'fn' name=ID '(' (parameters+=FunctionParameter (',' parameters+=FunctionParameter)*)? ')'
    ':' returnType=TypeReference body=FunctionBody;

FunctionParameter infers FunctionParameter:
    name=ID ':' annotation=TypeReference;

FunctionBody:
    FunctionExpressionBody | FunctionBlockBody;

FunctionExpressionBody infers FunctionExpressionBody:
    '=' expression=Expression;

FunctionBlockBody infers FunctionBlockBody:
    '{' statements+=FunctionBodyStatement* '}';

FunctionBodyStatement:
    Statement | ReturnStatement;

ReturnStatement infers ReturnStatement:
    'return' expression=Expression;

ForStatement infers ForStatement:
    'for' variable=ID 'in' iterable=Expression '{' body+=Statement* '}';

BracedIfStatement infers BracedIfStatement:
    'if' test=Expression '{' consequent+=Statement* '}' ('else' '{' alternate+=Statement* '}')?;

AddStatement infers AddStatement:
    'add' value=Expression 'to' name=ID ('at' index=Expression)?;

RemoveStatement infers RemoveStatement:
    'remove' count=Expression 'from' name=ID ('at' index=Expression)?;

TableDeclaration infers TableDeclaration:
    exported?='export'? 'table' name=ID '=' 'table' '(' binding=ID ')' '{' options+=TableOption* '}';

TableOption:
    TableTitle | TableColumn;

TableTitle infers TableTitle:
    'title' ':' value=STRING;

TableColumn infers TableColumn:
    'column' field=ID 'as' label=STRING;

ChartDeclaration infers ChartDeclaration:
    exported?='export'? 'chart' name=ID '=' kind=('bar' | 'column' | 'line' | 'scatter') '(' binding=ID ')' '{'
    options+=ChartOption* '}';

ChartOption:
    ChartTitle | ChartDescription | ChartShowTable | ChartField | ChartSeries;

ChartTitle infers ChartTitle:
    'title' ':' value=STRING;

ChartDescription infers ChartDescription:
    'description' ':' value=STRING;

ChartShowTable infers ChartShowTable:
    'showTable' expression=Expression;

ChartField infers ChartField:
    role=('category' | 'x' | 'y' | 'group' | 'labels') ':' field=ID;

ChartSeries infers ChartSeries:
    'series' (field=ID 'as')? label=STRING;

DiagramDeclaration infers DiagramDeclaration:
    'diagram' name=ID '{' members+=DiagramMember* '}';

DiagramMember:
    DiagramProperty | DiagramTime | DiagramContent;

DiagramProperty infers DiagramProperty:
    name=ID ':' expression=Expression;

DiagramTime infers DiagramTime:
    'time' name=ID 'from' from=Expression 'to' to=Expression 'duration' duration=Expression;

DiagramContent:
    DiagramElement | DiagramForBlock | DiagramIfBlock;

DiagramElement infers DiagramElement:
    primitive=ID name=ID '{' properties+=DiagramProperty* '}';

DiagramForBlock infers DiagramForBlock:
    'for' variable=ID 'in' iterable=Expression '{' content+=DiagramContent* '}';

DiagramIfBlock infers DiagramIfBlock:
    'if' test=Expression '{' consequent+=DiagramContent* '}' ('else' '{' alternate+=DiagramContent* '}')?;

TypeReference infers TypeReference:
    name=ID suffixes+=TypeSuffix*;

TypeSuffix returns string:
    '[]' | '?';

Expression infers Expression:
    Conditional;

Conditional infers Expression:
    IfExpression | OrExpression;

IfExpression infers ConditionalExpression:
    'if' test=OrExpression 'then' consequent=OrExpression 'else' alternate=OrExpression;

OrExpression infers Expression:
    AndExpression ({infer BinaryExpression.left=current} operator='or' right=AndExpression)*;

AndExpression infers Expression:
    ComparisonExpression ({infer BinaryExpression.left=current} operator='and' right=ComparisonExpression)*;

ComparisonExpression infers Expression:
    MeasurementConversionExpression (
      {infer BinaryExpression.left=current} operator=('==' | '!=' | '>' | '>=' | '<' | '<=') right=MeasurementConversionExpression
      | {infer TypeTestExpression.value=current} 'is' target=TypeReference
    )*;

MeasurementConversionExpression infers Expression:
    AdditiveExpression ({infer MeasurementConversion.value=current} 'in' unit=ID)*;

AdditiveExpression infers Expression:
    MultiplicativeExpression ({infer BinaryExpression.left=current} operator=('+' | '-') right=MultiplicativeExpression)*;

MultiplicativeExpression infers Expression:
    PowerExpression ({infer BinaryExpression.left=current} operator=('*' | '/' | '%') right=PowerExpression)*;

PowerExpression infers Expression:
    UnaryExpression ({infer BinaryExpression.left=current} operator='^' right=PowerExpression)?;

UnaryExpression infers Expression:
    {infer UnaryExpression} operator=('+' | '-' | 'not') operand=UnaryExpression
    | PrimaryExpression;

PrimaryExpression infers Expression:
    AtomExpression (
      {infer FieldAccess.receiver=current} '.' field=ID
      | {infer ListAccess.receiver=current} '[' index=Expression ']'
      | {infer MeasurementAttachment.value=current} unit=ID
    )*;

AtomExpression infers Expression:
    NumberLiteral | ImaginaryLiteral | BooleanLiteral | StringLiteral | NullLiteral | Identifier
    | QualifiedNativeCall | FunctionCall | RecordConstructor | ListLiteral | BracedIfExpression | ForExpression | MatchExpression
    | '(' Expression ')';

QualifiedNativeCall infers QualifiedNativeCall:
    namespace=ID '.' path+=ID ('.' path+=ID)* '(' (arguments+=Expression (',' arguments+=Expression)*)? ')';

NumberLiteral infers NumberLiteral:
    value=NUMBER;

ImaginaryLiteral infers ImaginaryLiteral:
    coefficient=NUMBER 'im';

BooleanLiteral infers BooleanLiteral:
    value=('true' | 'false');

StringLiteral infers StringLiteral:
    value=STRING;

NullLiteral infers NullLiteral:
    {infer NullLiteral} 'null';

Identifier infers Identifier:
    target=[NamedDeclaration:ID];

FunctionCall infers FunctionCall:
    callee=ID '(' (arguments+=Expression (',' arguments+=Expression)*)? ')';

RecordConstructor infers RecordConstructor:
    name=ID '{' (fields+=RecordField (',' fields+=RecordField)* ','?)? '}';

RecordField infers RecordField:
    name=ID '=' expression=Expression;

ListLiteral infers ListLiteral:
    '[' (range=RangeExpression | (elements+=Expression (',' elements+=Expression)*)?) ']';

RangeExpression infers RangeExpression:
    start=Expression 'to' end=Expression;

BracedIfExpression infers BracedIfExpression:
    'if' test=Expression '{' consequent+=FunctionBodyStatement* '}' 'else' '{' alternate+=FunctionBodyStatement* '}';

ForExpression infers ForExpression:
    'for' variable=ID 'in' iterable=Expression '{' body+=FunctionBodyStatement* '}';

MatchExpression infers MatchExpression:
    'match' expression=Expression '{' cases+=MatchCase* default=MatchDefault '}';

MatchCase infers MatchCase:
    'case' value=(NUMBER | STRING | 'true' | 'false') '=>' expression=Expression;

MatchDefault infers MatchDefault:
    'default' '=>' expression=Expression;

terminal ID:
    /[A-Za-z][A-Za-z0-9_]*/;

terminal NUMBER returns number:
    /[0-9]+(\.[0-9]+)?/;

terminal STRING:
    /"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'/;

hidden terminal WS:
    /[ \t\r\n]+/;